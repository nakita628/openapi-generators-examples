import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetInsightsPagesProjectSlugSummaryKey(
  params: Parameters<typeof client.insights.pages>[0],
  options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/pages/{project-slug}/summary', params, keyArgs] as const
}

export function useGetInsightsPagesProjectSlugSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.pages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsPagesProjectSlugSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights.pages(params).summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsPagesProjectSlugSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.pages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsPagesProjectSlugSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights.pages(params).summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInsightsPagesProjectSlugSummaryKey() {
  return ['insights', '/insights/pages/{project-slug}/summary', 'POST'] as const
}

export function usePostInsightsPagesProjectSlugSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.pages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[0]
        options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsightsPagesProjectSlugSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[0]
        options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[0]
            options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.insights
          .pages(params)
          .summary.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsKey(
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

export function useGetInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobs<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights['time-series'](params)
          .workflows(params2)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobs<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights['time-series'](params)
          .workflows(params2)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsOrgSlugSummaryKey(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{org-slug}/summary', params, keyArgs] as const
}

export function useGetInsightsOrgSlugSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsOrgSlugSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsOrgSlugSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsOrgSlugSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsProjectSlugBranchesKey(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{project-slug}/branches', params, keyArgs] as const
}

export function useGetInsightsProjectSlugBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsProjectSlugBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsProjectSlugFlakyTestsKey(
  params: Parameters<typeof client.insights>[0],
) {
  return ['insights', '/insights/{project-slug}/flaky-tests', params] as const
}

export function useGetInsightsProjectSlugFlakyTests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['flaky-tests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugFlakyTestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params)['flaky-tests'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsProjectSlugFlakyTests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['flaky-tests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugFlakyTestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params)['flaky-tests'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsProjectSlugWorkflowsKey(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{project-slug}/workflows', params, keyArgs] as const
}

export function useGetInsightsProjectSlugWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsProjectSlugWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsProjectSlugWorkflowsWorkflowNameKey(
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

export function useGetInsightsProjectSlugWorkflowsWorkflowName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsWorkflowNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).workflows(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsProjectSlugWorkflowsWorkflowName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsWorkflowNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).workflows(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsProjectSlugWorkflowsWorkflowNameJobsKey(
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

export function useGetInsightsProjectSlugWorkflowsWorkflowNameJobs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsWorkflowNameJobsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .insights(params)
          .workflows(params2)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsProjectSlugWorkflowsWorkflowNameJobs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsWorkflowNameJobsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .insights(params)
          .workflows(params2)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsProjectSlugWorkflowsWorkflowNameSummaryKey(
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

export function useGetInsightsProjectSlugWorkflowsWorkflowNameSummary<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsWorkflowNameSummaryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .insights(params)
          .workflows(params2)
          .summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsProjectSlugWorkflowsWorkflowNameSummary<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsWorkflowNameSummaryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .insights(params)
          .workflows(params2)
          .summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsProjectSlugWorkflowsWorkflowNameTestMetricsKey(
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

export function useGetInsightsProjectSlugWorkflowsWorkflowNameTestMetrics<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsWorkflowNameTestMetricsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .insights(params)
          .workflows(params2)
          ['test-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsProjectSlugWorkflowsWorkflowNameTestMetrics<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsProjectSlugWorkflowsWorkflowNameTestMetricsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .insights(params)
          .workflows(params2)
          ['test-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostJobsJobIdCancelKey() {
  return ['jobs', '/jobs/{job-id}/cancel', 'POST'] as const
}

export function usePostJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJobsJobIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeKey() {
  return ['me', '/me'] as const
}

export function useGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMeCollaborationsKey() {
  return ['me', '/me/collaborations'] as const
}

export function useGetMeCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.me.collaborations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.collaborations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.collaborations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMeCollaborationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.me.collaborations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.me.collaborations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.collaborations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.collaborations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMeCollaborationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.me.collaborations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationKey() {
  return ['organization', '/organization', 'POST'] as const
}

export function usePostOrganization<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization.post>[0]
      options?: Parameters<typeof client.organization.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organization.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization.post>[0]
        options?: Parameters<typeof client.organization.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization.post>[0]
            options?: Parameters<typeof client.organization.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationOrgSlugOrIdKey(
  params: Parameters<typeof client.organization>[0],
) {
  return ['organization', '/organization/{org-slug-or-id}', params] as const
}

export function useGetOrganizationOrgSlugOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationOrgSlugOrIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationOrgSlugOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationOrgSlugOrIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganizationOrgSlugOrIdKey() {
  return ['organization', '/organization/{org-slug-or-id}', 'DELETE'] as const
}

export function useDeleteOrganizationOrgSlugOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organization>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationOrgSlugOrIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organization>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organization>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organization>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationOrgSlugOrIdProjectKey() {
  return ['organization', '/organization/{org-slug-or-id}/project', 'POST'] as const
}

export function usePostOrganizationOrgSlugOrIdProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['project']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['project']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization>['project']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organization>['project']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationOrgSlugOrIdProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['project']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization>['project']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organization>['project']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organization>['project']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organization>['project']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organization(params)
          .project.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationOrgSlugOrIdUrlOrbAllowListKey(
  params: Parameters<typeof client.organization>[0],
) {
  return ['organization', '/organization/{org-slug-or-id}/url-orb-allow-list', params] as const
}

export function useGetOrganizationOrgSlugOrIdUrlOrbAllowList<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationOrgSlugOrIdUrlOrbAllowListKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organization(params)
          ['url-orb-allow-list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationOrgSlugOrIdUrlOrbAllowList<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationOrgSlugOrIdUrlOrbAllowListKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organization(params)
          ['url-orb-allow-list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationOrgSlugOrIdUrlOrbAllowListKey() {
  return ['organization', '/organization/{org-slug-or-id}/url-orb-allow-list', 'POST'] as const
}

export function usePostOrganizationOrgSlugOrIdUrlOrbAllowList<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organization>['url-orb-allow-list']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationOrgSlugOrIdUrlOrbAllowListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organization>['url-orb-allow-list']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.organization>['url-orb-allow-list']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organization>['url-orb-allow-list']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organization(params)
          ['url-orb-allow-list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdKey() {
  return [
    'organization',
    '/organization/{org-slug-or-id}/url-orb-allow-list/{allow-list-entry-id}',
    'DELETE',
  ] as const
}

export function useDeleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  params2: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organization(params)
          ['url-orb-allow-list'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPipelineKey(options?: Parameters<typeof client.pipeline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pipeline', '/pipeline', keyArgs] as const
}

export function useGetPipeline<
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.pipeline.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPipeline<
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.pipeline.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPipelineContinueKey() {
  return ['pipeline', '/pipeline/continue', 'POST'] as const
}

export function usePostPipelineContinue<
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.continue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pipeline.continue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pipeline.continue.post>[0]
      options?: Parameters<typeof client.pipeline.continue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPipelineContinueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pipeline.continue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pipeline.continue.post>[0]
        options?: Parameters<typeof client.pipeline.continue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pipeline.continue.post>[0]
            options?: Parameters<typeof client.pipeline.continue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pipeline.continue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPipelinePipelineIdKey(params: Parameters<typeof client.pipeline>[0]) {
  return ['pipeline', '/pipeline/{pipeline-id}', params] as const
}

export function useGetPipelinePipelineId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pipeline>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelinePipelineIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPipelinePipelineId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pipeline>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelinePipelineIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPipelinePipelineIdConfigKey(params: Parameters<typeof client.pipeline>[0]) {
  return ['pipeline', '/pipeline/{pipeline-id}/config', params] as const
}

export function useGetPipelinePipelineIdConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pipeline>['config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelinePipelineIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline(params).config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPipelinePipelineIdConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pipeline>['config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelinePipelineIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline(params).config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPipelinePipelineIdWorkflowKey(
  params: Parameters<typeof client.pipeline>[0],
  options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pipeline', '/pipeline/{pipeline-id}/workflow', params, keyArgs] as const
}

export function useGetPipelinePipelineIdWorkflow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelinePipelineIdWorkflowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline(params).workflow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPipelinePipelineIdWorkflow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelinePipelineIdWorkflowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline(params).workflow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectProjectSlugKey(params: Parameters<typeof client.project>[0]) {
  return ['project', '/project/{project-slug}', params] as const
}

export function useGetProjectProjectSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectProjectSlugKey() {
  return ['project', '/project/{project-slug}', 'DELETE'] as const
}

export function useDeleteProjectProjectSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.project>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.project>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectProjectSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.project>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.project>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.project>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.project>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.project(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectProjectSlugCheckoutKeyKey(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/checkout-key', params, keyArgs] as const
}

export function useGetProjectProjectSlugCheckoutKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugCheckoutKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params)['checkout-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlugCheckoutKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugCheckoutKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params)['checkout-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectProjectSlugCheckoutKeyKey() {
  return ['project', '/project/{project-slug}/checkout-key', 'POST'] as const
}

export function usePostProjectProjectSlugCheckoutKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[0]
        options?: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectProjectSlugCheckoutKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[0]
        options?: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[0]
            options?: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .project(params)
          ['checkout-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectProjectSlugCheckoutKeyFingerprintKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['checkout-key']>[0],
) {
  return ['project', '/project/{project-slug}/checkout-key/{fingerprint}', params, params2] as const
}

export function useGetProjectProjectSlugCheckoutKeyFingerprint<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugCheckoutKeyFingerprintKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .project(params)
          ['checkout-key'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlugCheckoutKeyFingerprint<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugCheckoutKeyFingerprintKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .project(params)
          ['checkout-key'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectProjectSlugCheckoutKeyFingerprintKey() {
  return ['project', '/project/{project-slug}/checkout-key/{fingerprint}', 'DELETE'] as const
}

export function useDeleteProjectProjectSlugCheckoutKeyFingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['checkout-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectProjectSlugCheckoutKeyFingerprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .project(params)
          ['checkout-key'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectProjectSlugEnvvarKey(params: Parameters<typeof client.project>[0]) {
  return ['project', '/project/{project-slug}/envvar', params] as const
}

export function useGetProjectProjectSlugEnvvar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['envvar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugEnvvarKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).envvar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlugEnvvar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['envvar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugEnvvarKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).envvar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectProjectSlugEnvvarKey() {
  return ['project', '/project/{project-slug}/envvar', 'POST'] as const
}

export function usePostProjectProjectSlugEnvvar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project>['envvar']['post']>[0]
        options?: Parameters<ReturnType<typeof client.project>['envvar']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectProjectSlugEnvvarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project>['envvar']['post']>[0]
        options?: Parameters<ReturnType<typeof client.project>['envvar']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.project>['envvar']['post']>[0]
            options?: Parameters<ReturnType<typeof client.project>['envvar']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.project(params).envvar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectProjectSlugEnvvarNameKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
) {
  return ['project', '/project/{project-slug}/envvar/{name}', params, params2] as const
}

export function useGetProjectProjectSlugEnvvarName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugEnvvarNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).envvar(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlugEnvvarName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugEnvvarNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).envvar(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectProjectSlugEnvvarNameKey() {
  return ['project', '/project/{project-slug}/envvar/{name}', 'DELETE'] as const
}

export function useDeleteProjectProjectSlugEnvvarName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectProjectSlugEnvvarNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.project>['envvar']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .project(params)
          .envvar(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectProjectSlugJobJobNumberCancelKey() {
  return ['project', '/project/{project-slug}/job/{job-number}/cancel', 'POST'] as const
}

export function usePostProjectProjectSlugJobJobNumberCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['job']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectProjectSlugJobJobNumberCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .project(params)
          .job(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectProjectSlugPipelineKey(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/pipeline', params, keyArgs] as const
}

export function useGetProjectProjectSlugPipeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugPipelineKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).pipeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlugPipeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugPipelineKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).pipeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectProjectSlugPipelineKey() {
  return ['project', '/project/{project-slug}/pipeline', 'POST'] as const
}

export function usePostProjectProjectSlugPipeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[0]
        options?: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectProjectSlugPipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[0]
        options?: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[0]
            options?: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.project(params).pipeline.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectProjectSlugPipelineMineKey(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/pipeline/mine', params, keyArgs] as const
}

export function useGetProjectProjectSlugPipelineMine<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugPipelineMineKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).pipeline.mine.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlugPipelineMine<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugPipelineMineKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).pipeline.mine.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectProjectSlugPipelinePipelineNumberKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['pipeline']>[0],
) {
  return ['project', '/project/{project-slug}/pipeline/{pipeline-number}', params, params2] as const
}

export function useGetProjectProjectSlugPipelinePipelineNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['pipeline']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugPipelinePipelineNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).pipeline(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlugPipelinePipelineNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['pipeline']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugPipelinePipelineNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).pipeline(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectProjectSlugScheduleKey(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/schedule', params, keyArgs] as const
}

export function useGetProjectProjectSlugSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugScheduleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProjectSlugSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProjectSlugScheduleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project(params).schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectProjectSlugScheduleKey() {
  return ['project', '/project/{project-slug}/schedule', 'POST'] as const
}

export function usePostProjectProjectSlugSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project>['schedule']['post']>[0]
        options?: Parameters<ReturnType<typeof client.project>['schedule']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectProjectSlugScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project>['schedule']['post']>[0]
        options?: Parameters<ReturnType<typeof client.project>['schedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.project>['schedule']['post']>[0]
            options?: Parameters<ReturnType<typeof client.project>['schedule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.project(params).schedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScheduleScheduleIdKey(params: Parameters<typeof client.schedule>[0]) {
  return ['schedule', '/schedule/{schedule-id}', params] as const
}

export function useGetScheduleScheduleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.schedule>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduleScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.schedule(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScheduleScheduleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.schedule>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduleScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.schedule(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteScheduleScheduleIdKey() {
  return ['schedule', '/schedule/{schedule-id}', 'DELETE'] as const
}

export function useDeleteScheduleScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.schedule>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.schedule>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScheduleScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.schedule>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.schedule>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.schedule>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.schedule>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.schedule(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchScheduleScheduleIdKey() {
  return ['schedule', '/schedule/{schedule-id}', 'PATCH'] as const
}

export function usePatchScheduleScheduleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.schedule>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.schedule>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.schedule>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchScheduleScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.schedule>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.schedule>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.schedule>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.schedule>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.schedule>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.schedule(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserIdKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{id}', params] as const
}

export function useGetUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkflowIdApproveApprovalRequestIdKey() {
  return ['workflow', '/workflow/{id}/approve/{approval_request_id}', 'POST'] as const
}

export function usePostWorkflowIdApproveApprovalRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflow>[0],
  params2: Parameters<ReturnType<typeof client.workflow>['approve']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkflowIdApproveApprovalRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workflow>['approve']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workflow(params)
          .approve(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkflowIdCancelKey() {
  return ['workflow', '/workflow/{id}/cancel', 'POST'] as const
}

export function usePostWorkflowIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkflowIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workflow(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkflowIdJobKey(params: Parameters<typeof client.workflow>[0]) {
  return ['workflow', '/workflow/{id}/job', params] as const
}

export function useGetWorkflowIdJob<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workflow>['job']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowIdJobKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflow(params).job.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflowIdJob<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workflow>['job']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowIdJobKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflow(params).job.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkflowIdRerunKey() {
  return ['workflow', '/workflow/{id}/rerun', 'POST'] as const
}

export function usePostWorkflowIdRerun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['rerun']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['rerun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkflowIdRerunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['rerun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workflow(params).rerun.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIDOidcCustomClaimsKey(params: Parameters<typeof client.org>[0]) {
  return ['org', '/org/{orgID}/oidc-custom-claims', params] as const
}

export function useGetOrgOrgIDOidcCustomClaims<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIDOidcCustomClaimsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params)['oidc-custom-claims'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIDOidcCustomClaims<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIDOidcCustomClaimsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params)['oidc-custom-claims'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrgOrgIDOidcCustomClaimsKey() {
  return ['org', '/org/{orgID}/oidc-custom-claims', 'DELETE'] as const
}

export function useDeleteOrgOrgIDOidcCustomClaims<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[0]
        options: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIDOidcCustomClaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[0]
        options: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[0]
            options: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          ['oidc-custom-claims'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrgOrgIDOidcCustomClaimsKey() {
  return ['org', '/org/{orgID}/oidc-custom-claims', 'PATCH'] as const
}

export function usePatchOrgOrgIDOidcCustomClaims<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrgOrgIDOidcCustomClaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          ['oidc-custom-claims'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIDProjectProjectIDOidcCustomClaimsKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
) {
  return ['org', '/org/{orgID}/project/{projectID}/oidc-custom-claims', params, params2] as const
}

export function useGetOrgOrgIDProjectProjectIDOidcCustomClaims<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIDProjectProjectIDOidcCustomClaimsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['oidc-custom-claims'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIDProjectProjectIDOidcCustomClaims<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIDProjectProjectIDOidcCustomClaimsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['oidc-custom-claims'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrgOrgIDProjectProjectIDOidcCustomClaimsKey() {
  return ['org', '/org/{orgID}/project/{projectID}/oidc-custom-claims', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIDProjectProjectIDOidcCustomClaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['oidc-custom-claims'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrgOrgIDProjectProjectIDOidcCustomClaimsKey() {
  return ['org', '/org/{orgID}/project/{projectID}/oidc-custom-claims', 'PATCH'] as const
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
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrgOrgIDProjectProjectIDOidcCustomClaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['oidc-custom-claims'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOwnerOwnerIDContextContextDecisionKey(
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['owner', '/owner/{ownerID}/context/{context}/decision', params, params2, keyArgs] as const
}

export function useGetOwnerOwnerIDContextContextDecision<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextDecisionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOwnerOwnerIDContextContextDecision<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextDecisionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOwnerOwnerIDContextContextDecisionKey() {
  return ['owner', '/owner/{ownerID}/context/{context}/decision', 'POST'] as const
}

export function usePostOwnerOwnerIDContextContextDecision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOwnerOwnerIDContextContextDecisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOwnerOwnerIDContextContextDecisionSettingsKey(
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
) {
  return ['owner', '/owner/{ownerID}/context/{context}/decision/settings', params, params2] as const
}

export function useGetOwnerOwnerIDContextContextDecisionSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextDecisionSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOwnerOwnerIDContextContextDecisionSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextDecisionSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchOwnerOwnerIDContextContextDecisionSettingsKey() {
  return ['owner', '/owner/{ownerID}/context/{context}/decision/settings', 'PATCH'] as const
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
>(
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOwnerOwnerIDContextContextDecisionSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision.settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOwnerOwnerIDContextContextDecisionDecisionIDKey(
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

export function useGetOwnerOwnerIDContextContextDecisionDecisionID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextDecisionDecisionIDKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOwnerOwnerIDContextContextDecisionDecisionID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextDecisionDecisionIDKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleKey(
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

export function useGetOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']
      >['policy-bundle']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision(params3)
          ['policy-bundle'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']
      >['policy-bundle']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          .decision(params3)
          ['policy-bundle'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOwnerOwnerIDContextContextPolicyBundleKey(
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
) {
  return ['owner', '/owner/{ownerID}/context/{context}/policy-bundle', params, params2] as const
}

export function useGetOwnerOwnerIDContextContextPolicyBundle<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextPolicyBundleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          ['policy-bundle'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOwnerOwnerIDContextContextPolicyBundle<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextPolicyBundleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          ['policy-bundle'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOwnerOwnerIDContextContextPolicyBundleKey() {
  return ['owner', '/owner/{ownerID}/context/{context}/policy-bundle', 'POST'] as const
}

export function usePostOwnerOwnerIDContextContextPolicyBundle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOwnerOwnerIDContextContextPolicyBundleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          ['policy-bundle'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOwnerOwnerIDContextContextPolicyBundlePolicyNameKey(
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

export function useGetOwnerOwnerIDContextContextPolicyBundlePolicyName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextPolicyBundlePolicyNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          ['policy-bundle'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOwnerOwnerIDContextContextPolicyBundlePolicyName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwnerOwnerIDContextContextPolicyBundlePolicyNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .owner(params)
          .context(params2)
          ['policy-bundle'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContextKey(options?: Parameters<typeof client.context.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['context', '/context', keyArgs] as const
}

export function useGetContext<
  TError = Exclude<Awaited<ReturnType<typeof client.context.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.context.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContext<
  TError = Exclude<Awaited<ReturnType<typeof client.context.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.context.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContextKey() {
  return ['context', '/context', 'POST'] as const
}

export function usePostContext<
  TError = Exclude<Awaited<ReturnType<typeof client.context.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.context.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.context.post>[0]
      options?: Parameters<typeof client.context.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.context.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.context.post>[0]
        options?: Parameters<typeof client.context.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.context.post>[0]
            options?: Parameters<typeof client.context.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.context.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContextContextIdKey(params: Parameters<typeof client.context>[0]) {
  return ['context', '/context/{context_id}', params] as const
}

export function useGetContextContextId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.context>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContextContextIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.context(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContextContextId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.context>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContextContextIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.context(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteContextContextIdKey() {
  return ['context', '/context/{context_id}', 'DELETE'] as const
}

export function useDeleteContextContextId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.context>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.context>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContextContextIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.context>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.context>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.context>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.context>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.context(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContextContextIdEnvironmentVariableKey(
  params: Parameters<typeof client.context>[0],
  options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['context', '/context/{context_id}/environment-variable', params, keyArgs] as const
}

export function useGetContextContextIdEnvironmentVariable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContextContextIdEnvironmentVariableKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .context(params)
          ['environment-variable'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContextContextIdEnvironmentVariable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContextContextIdEnvironmentVariableKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .context(params)
          ['environment-variable'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContextContextIdEnvironmentVariableEnvVarNameKey() {
  return ['context', '/context/{context_id}/environment-variable/{env_var_name}', 'PUT'] as const
}

export function usePutContextContextIdEnvironmentVariableEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['environment-variable']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContextContextIdEnvironmentVariableEnvVarNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .context(params)
          ['environment-variable'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContextContextIdEnvironmentVariableEnvVarNameKey() {
  return ['context', '/context/{context_id}/environment-variable/{env_var_name}', 'DELETE'] as const
}

export function useDeleteContextContextIdEnvironmentVariableEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['environment-variable']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContextContextIdEnvironmentVariableEnvVarNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .context(params)
          ['environment-variable'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContextContextIdRestrictionsKey(
  params: Parameters<typeof client.context>[0],
) {
  return ['context', '/context/{context_id}/restrictions', params] as const
}

export function useGetContextContextIdRestrictions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.context>['restrictions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContextContextIdRestrictionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.context(params).restrictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContextContextIdRestrictions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.context>['restrictions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContextContextIdRestrictionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.context(params).restrictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContextContextIdRestrictionsKey() {
  return ['context', '/context/{context_id}/restrictions', 'POST'] as const
}

export function usePostContextContextIdRestrictions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContextContextIdRestrictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .context(params)
          .restrictions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContextContextIdRestrictionsRestrictionIdKey() {
  return ['context', '/context/{context_id}/restrictions/{restriction_id}', 'DELETE'] as const
}

export function useDeleteContextContextIdRestrictionsRestrictionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['restrictions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContextContextIdRestrictionsRestrictionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .context(params)
          .restrictions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectProviderOrganizationProjectSettingsKey(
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

export function useGetProjectProviderOrganizationProjectSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProviderOrganizationProjectSettingsKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .project(params)(params2)(params3)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectProviderOrganizationProjectSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectProviderOrganizationProjectSettingsKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .project(params)(params2)(params3)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchProjectProviderOrganizationProjectSettingsKey() {
  return ['project', '/project/{provider}/{organization}/{project}/settings', 'PATCH'] as const
}

export function usePatchProjectProviderOrganizationProjectSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProjectProviderOrganizationProjectSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .project(params)(params2)(params3)
          .settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdGroupsKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{org_id}/groups', params, keyArgs] as const
}

export function useGetOrganizationsOrgIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrgIdGroupsKey() {
  return ['organizations', '/organizations/{org_id}/groups', 'POST'] as const
}

export function usePostOrganizationsOrgIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrgIdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdGroupsGroupIdKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['groups']>[0],
) {
  return ['organizations', '/organizations/{org_id}/groups/{group_id}', params, params2] as const
}

export function useGetOrganizationsOrgIdGroupsGroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdGroupsGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdGroupsGroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdGroupsGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganizationsOrgIdGroupsGroupIdKey() {
  return ['organizations', '/organizations/{org_id}/groups/{group_id}', 'DELETE'] as const
}

export function useDeleteOrganizationsOrgIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrgIdGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .groups(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrgIdUsageExportJobKey() {
  return ['organizations', '/organizations/{org_id}/usage_export_job', 'POST'] as const
}

export function usePostOrganizationsOrgIdUsageExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['usage_export_job']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['usage_export_job']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['usage_export_job']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrgIdUsageExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['usage_export_job']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['usage_export_job']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['usage_export_job']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['usage_export_job']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .usage_export_job.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdUsageExportJobUsageExportJobIdKey(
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

export function useGetOrganizationsOrgIdUsageExportJobUsageExportJobId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdUsageExportJobUsageExportJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .usage_export_job(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdUsageExportJobUsageExportJobId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdUsageExportJobUsageExportJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .usage_export_job(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectProviderOrganizationProjectPipelineRunKey() {
  return ['project', '/project/{provider}/{organization}/{project}/pipeline/run', 'POST'] as const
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
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectProviderOrganizationProjectPipelineRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .project(params)(params2)(params3)
          .pipeline.run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdPipelineDefinitionsKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_id}/pipeline-definitions', params] as const
}

export function useGetProjectsProjectIdPipelineDefinitions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdPipelineDefinitionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdPipelineDefinitions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdPipelineDefinitionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdPipelineDefinitionsKey() {
  return ['projects', '/projects/{project_id}/pipeline-definitions', 'POST'] as const
}

export function usePostProjectsProjectIdPipelineDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdPipelineDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['pipeline-definitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdKey(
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

export function useGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdKey() {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
    'DELETE',
  ] as const
}

export function useDeleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdKey() {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
    'PATCH',
  ] as const
}

export function usePatchProjectsProjectIdPipelineDefinitionsPipelineDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersKey(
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

export function useGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'](params2)
          .triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'](params2)
          .triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersKey() {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          ['pipeline-definitions'](params2)
          .triggers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdTriggersTriggerIdKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
) {
  return ['projects', '/projects/{project_id}/triggers/{trigger_id}', params, params2] as const
}

export function useGetProjectsProjectIdTriggersTriggerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTriggersTriggerIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).triggers(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdTriggersTriggerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTriggersTriggerIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).triggers(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdTriggersTriggerIdKey() {
  return ['projects', '/projects/{project_id}/triggers/{trigger_id}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdTriggersTriggerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdTriggersTriggerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .triggers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProjectsProjectIdTriggersTriggerIdKey() {
  return ['projects', '/projects/{project_id}/triggers/{trigger_id}', 'PATCH'] as const
}

export function usePatchProjectsProjectIdTriggersTriggerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProjectsProjectIdTriggersTriggerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .triggers(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectIdRollbackKey() {
  return ['projects', '/projects/{project_id}/rollback', 'POST'] as const
}

export function usePostProjectsProjectIdRollback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['rollback']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['rollback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdRollbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['rollback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).rollback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeployEnvironmentsKey(
  options: Parameters<typeof client.deploy.environments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploy', '/deploy/environments', keyArgs] as const
}

export function useGetDeployEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.environments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deploy.environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.deploy.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployEnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.deploy.environments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeployEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.environments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deploy.environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.deploy.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployEnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.deploy.environments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeployEnvironmentsEnvironmentIdKey(
  params: Parameters<typeof client.deploy.environments>[0],
) {
  return ['deploy', '/deploy/environments/{environment_id}', params] as const
}

export function useGetDeployEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.deploy.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployEnvironmentsEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeployEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.deploy.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployEnvironmentsEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeployComponentsKey(
  options: Parameters<typeof client.deploy.components.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploy', '/deploy/components', keyArgs] as const
}

export function useGetDeployComponents<
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.components.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deploy.components.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.deploy.components.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployComponentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.deploy.components.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.components.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeployComponents<
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.components.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deploy.components.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.deploy.components.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployComponentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.deploy.components.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.components.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeployComponentsComponentIdKey(
  params: Parameters<typeof client.deploy.components>[0],
) {
  return ['deploy', '/deploy/components/{component_id}', params] as const
}

export function useGetDeployComponentsComponentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.deploy.components>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployComponentsComponentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.components(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeployComponentsComponentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.deploy.components>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployComponentsComponentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.components(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeployComponentsComponentIdVersionsKey(
  params: Parameters<typeof client.deploy.components>[0],
  options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploy', '/deploy/components/{component_id}/versions', params, keyArgs] as const
}

export function useGetDeployComponentsComponentIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployComponentsComponentIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.components(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeployComponentsComponentIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeployComponentsComponentIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploy.components(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhookKey(options: Parameters<typeof client.webhook.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook', '/webhook', keyArgs] as const
}

export function useGetWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webhook.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webhook.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhookKey() {
  return ['webhook', '/webhook', 'POST'] as const
}

export function usePostWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhook.post>[0]
      options?: Parameters<typeof client.webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhook.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhook.post>[0]
        options?: Parameters<typeof client.webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhook.post>[0]
            options?: Parameters<typeof client.webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhookWebhookIdKey(params: Parameters<typeof client.webhook>[0]) {
  return ['webhook', '/webhook/{webhook_id}', params] as const
}

export function useGetWebhookWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhook>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhook>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhookWebhookIdKey() {
  return ['webhook', '/webhook/{webhook_id}', 'PUT'] as const
}

export function usePutWebhookWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhook>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhook>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhookWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhook>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhook>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhook>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhook>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhookWebhookIdKey() {
  return ['webhook', '/webhook/{webhook_id}', 'DELETE'] as const
}

export function useDeleteWebhookWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhook>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhook>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhookWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhook>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhook>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhook>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhook>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOtelExportersKey(options: Parameters<typeof client.otel.exporters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['otel', '/otel/exporters', keyArgs] as const
}

export function useGetOtelExporters<
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.otel.exporters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtelExportersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.otel.exporters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOtelExporters<
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.otel.exporters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtelExportersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.otel.exporters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOtelExportersKey() {
  return ['otel', '/otel/exporters', 'POST'] as const
}

export function usePostOtelExporters<
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.otel.exporters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.otel.exporters.post>[0]
      options?: Parameters<typeof client.otel.exporters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOtelExportersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.otel.exporters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.otel.exporters.post>[0]
        options?: Parameters<typeof client.otel.exporters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.otel.exporters.post>[0]
            options?: Parameters<typeof client.otel.exporters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.otel.exporters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOtelExportersOtelExporterIdKey() {
  return ['otel', '/otel/exporters/{otel_exporter_id}', 'DELETE'] as const
}

export function useDeleteOtelExportersOtelExporterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otel.exporters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.otel.exporters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otel.exporters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOtelExportersOtelExporterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otel.exporters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.otel.exporters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPipelinePipelineIdValuesKey(params: Parameters<typeof client.pipeline>[0]) {
  return ['pipeline', '/pipeline/{pipeline_id}/values', params] as const
}

export function useGetPipelinePipelineIdValues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pipeline>['values']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelinePipelineIdValuesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline(params).values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPipelinePipelineIdValues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pipeline>['values']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPipelinePipelineIdValuesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pipeline(params).values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkflowIdKey(params: Parameters<typeof client.workflow>[0]) {
  return ['workflow', '/workflow/{id}', params] as const
}

export function useGetWorkflowId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workflow>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWorkflowIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflow(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflowId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workflow>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWorkflowIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflow(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJobsJobIdKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{job_id}', params] as const
}

export function useGetJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
