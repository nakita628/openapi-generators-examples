import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAgentSessionsQueryKey() {
  return ['api', '/api/agent_sessions'] as const
}

export function getApiAgentSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.agent_sessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.agent_sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.agent_sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.agent_sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAgentSessionsQueryKey>
  >({
    queryKey: getApiAgentSessionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.agent_sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAgentSessions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.agent_sessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.agent_sessions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.agent_sessions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAgentSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.agent_sessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAgentSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAgentSessionsMutationKey() {
  return ['api', '/api/agent_sessions', 'POST'] as const
}

export function getPostApiAgentSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.agent_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.agent_sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.agent_sessions.post>[0]
      options?: Parameters<typeof client.api.agent_sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAgentSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.agent_sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAgentSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.agent_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.agent_sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.agent_sessions.post>[0]
            options?: Parameters<typeof client.api.agent_sessions.post>[1]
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
    const mutationDefaults = getPostApiAgentSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAgentSessionsIdQueryKey(
  params: Parameters<typeof client.api.agent_sessions>[0],
) {
  return ['api', '/api/agent_sessions/{id}', params] as const
}

export function getApiAgentSessionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.agent_sessions>[0],
  options?: Parameters<ReturnType<typeof client.api.agent_sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAgentSessionsIdQueryKey>
  >({
    queryKey: getApiAgentSessionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .agent_sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAgentSessionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.agent_sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAgentSessionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.agent_sessions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAgentSessionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAgentSessionsPresignMutationKey() {
  return ['api', '/api/agent_sessions/presign', 'POST'] as const
}

export function getPostApiAgentSessionsPresignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.agent_sessions.presign.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.agent_sessions.presign.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.agent_sessions.presign.post>[0]
      options?: Parameters<typeof client.api.agent_sessions.presign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAgentSessionsPresignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.agent_sessions.presign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAgentSessionsPresign<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.agent_sessions.presign.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.agent_sessions.presign.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.agent_sessions.presign.post>[0]
            options?: Parameters<typeof client.api.agent_sessions.presign.post>[1]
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
    const mutationDefaults = getPostApiAgentSessionsPresignMutationOptions<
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

export function getApiAgentSessionsIdRawUrlQueryKey(
  params: Parameters<typeof client.api.agent_sessions>[0],
) {
  return ['api', '/api/agent_sessions/{id}/raw_url', params] as const
}

export function getApiAgentSessionsIdRawUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.agent_sessions>[0],
  options?: Parameters<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAgentSessionsIdRawUrlQueryKey>
  >({
    queryKey: getApiAgentSessionsIdRawUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .agent_sessions(params)
        .raw_url.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAgentSessionsIdRawUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.agent_sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAgentSessionsIdRawUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAgentSessionsIdRawUrlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAnalyticsTotalsQueryKey(
  options?: Parameters<typeof client.api.analytics.totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/totals', keyArgs] as const
}

export function getApiAnalyticsTotalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.totals.get>>['error'], null>,
>(options?: Parameters<typeof client.api.analytics.totals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.analytics.totals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsTotalsQueryKey>
  >({
    queryKey: getApiAnalyticsTotalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analytics.totals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAnalyticsTotals<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.totals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analytics.totals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAnalyticsTotalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analytics.totals.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsTotalsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAnalyticsHistoricalQueryKey(
  options: Parameters<typeof client.api.analytics.historical.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/historical', keyArgs] as const
}

export function getApiAnalyticsHistoricalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.historical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.historical.get>>['error'], null>,
>(options: Parameters<typeof client.api.analytics.historical.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.historical.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsHistoricalQueryKey>
  >({
    queryKey: getApiAnalyticsHistoricalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analytics.historical.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAnalyticsHistorical<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.historical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.historical.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analytics.historical.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAnalyticsHistoricalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.analytics.historical.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiAnalyticsHistoricalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAnalyticsPastDayQueryKey(
  options?: Parameters<typeof client.api.analytics.past_day.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/past_day', keyArgs] as const
}

export function getApiAnalyticsPastDayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.past_day.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.past_day.get>>['error'], null>,
>(options?: Parameters<typeof client.api.analytics.past_day.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.analytics.past_day.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsPastDayQueryKey>
  >({
    queryKey: getApiAnalyticsPastDayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analytics.past_day.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAnalyticsPastDay<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.past_day.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.past_day.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analytics.past_day.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAnalyticsPastDayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analytics.past_day.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsPastDayQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAnalyticsReferrersQueryKey(
  options?: Parameters<typeof client.api.analytics.referrers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/referrers', keyArgs] as const
}

export function getApiAnalyticsReferrersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.referrers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.referrers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.analytics.referrers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.referrers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsReferrersQueryKey>
  >({
    queryKey: getApiAnalyticsReferrersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analytics.referrers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAnalyticsReferrers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.referrers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.referrers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analytics.referrers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAnalyticsReferrersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analytics.referrers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsReferrersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAnalyticsTopContributorsQueryKey(
  options?: Parameters<typeof client.api.analytics.top_contributors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/top_contributors', keyArgs] as const
}

export function getApiAnalyticsTopContributorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.analytics.top_contributors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsTopContributorsQueryKey>
  >({
    queryKey: getApiAnalyticsTopContributorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analytics.top_contributors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAnalyticsTopContributors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAnalyticsTopContributorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analytics.top_contributors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsTopContributorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAnalyticsFollowerEngagementQueryKey(
  options?: Parameters<typeof client.api.analytics.follower_engagement.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/follower_engagement', keyArgs] as const
}

export function getApiAnalyticsFollowerEngagementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.analytics.follower_engagement.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsFollowerEngagementQueryKey>
  >({
    queryKey: getApiAnalyticsFollowerEngagementQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analytics.follower_engagement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAnalyticsFollowerEngagement<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAnalyticsFollowerEngagementQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analytics.follower_engagement.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAnalyticsFollowerEngagementQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAnalyticsDashboardQueryKey(
  options?: Parameters<typeof client.api.analytics.dashboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/dashboard', keyArgs] as const
}

export function getApiAnalyticsDashboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>['error'], null>,
>(options?: Parameters<typeof client.api.analytics.dashboard.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsDashboardQueryKey>
  >({
    queryKey: getApiAnalyticsDashboardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analytics.dashboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAnalyticsDashboard<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAnalyticsDashboardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analytics.dashboard.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsDashboardQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAnalyticsHeatmapQueryKey(
  options?: Parameters<typeof client.api.analytics.heatmap.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/heatmap', keyArgs] as const
}

export function getApiAnalyticsHeatmapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>['error'], null>,
>(options?: Parameters<typeof client.api.analytics.heatmap.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsHeatmapQueryKey>
  >({
    queryKey: getApiAnalyticsHeatmapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analytics.heatmap.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAnalyticsHeatmap<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAnalyticsHeatmapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analytics.heatmap.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsHeatmapQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticlesQueryKey(options?: Parameters<typeof client.api.articles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles', keyArgs] as const
}

export function getApiArticlesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesQueryKey>
  >({
    queryKey: getApiArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticles<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiArticlesMutationKey() {
  return ['api', '/api/articles', 'POST'] as const
}

export function getPostApiArticlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.articles.post>[0]
      options?: Parameters<typeof client.api.articles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.articles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.articles.post>[0]
            options?: Parameters<typeof client.api.articles.post>[1]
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
    const mutationDefaults = getPostApiArticlesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiArticlesSearchQueryKey(
  options?: Parameters<typeof client.api.articles.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/search', keyArgs] as const
}

export function getApiArticlesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesSearchQueryKey>
  >({
    queryKey: getApiArticlesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticlesLatestQueryKey(
  options?: Parameters<typeof client.api.articles.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/latest', keyArgs] as const
}

export function getApiArticlesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesLatestQueryKey>
  >({
    queryKey: getApiArticlesLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.latest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticlesIdQueryKey(params: Parameters<typeof client.api.articles>[0]) {
  return ['api', '/api/articles/{id}', params] as const
}

export function getApiArticlesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesIdQueryKey>
  >({
    queryKey: getApiArticlesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .articles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiArticlesIdMutationKey() {
  return ['api', '/api/articles/{id}', 'PUT'] as const
}

export function getPutApiArticlesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.articles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.articles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiArticlesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.articles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiArticlesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.articles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.articles>['put']>[1]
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
    const mutationDefaults = getPutApiArticlesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiArticlesUsernameSlugQueryKey(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
) {
  return ['api', '/api/articles/{username}/{slug}', params, params2] as const
}

export function getApiArticlesUsernameSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.articles>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesUsernameSlugQueryKey>
  >({
    queryKey: getApiArticlesUsernameSlugQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .articles(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesUsernameSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.api.articles>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesUsernameSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.articles>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiArticlesUsernameSlugQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiArticlesMeQueryKey(
  options?: Parameters<typeof client.api.articles.me.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me', keyArgs] as const
}

export function getApiArticlesMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeQueryKey>
  >({
    queryKey: getApiArticlesMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticlesMePublishedQueryKey(
  options?: Parameters<typeof client.api.articles.me.published.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/published', keyArgs] as const
}

export function getApiArticlesMePublishedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.published.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.me.published.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesMePublishedQueryKey>
  >({
    queryKey: getApiArticlesMePublishedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.me.published.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesMePublished<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.published.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesMePublishedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.published.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesMePublishedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticlesMeUnpublishedQueryKey(
  options?: Parameters<typeof client.api.articles.me.unpublished.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/unpublished', keyArgs] as const
}

export function getApiArticlesMeUnpublishedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.articles.me.unpublished.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
  >({
    queryKey: getApiArticlesMeUnpublishedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.me.unpublished.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesMeUnpublished<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.unpublished.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesMeUnpublishedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticlesMeAllQueryKey(
  options?: Parameters<typeof client.api.articles.me.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/all', keyArgs] as const
}

export function getApiArticlesMeAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.all.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.me.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.me.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeAllQueryKey>
  >({
    queryKey: getApiArticlesMeAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.me.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesMeAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.all.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesMeAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesMeAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiArticlesIdUnpublishMutationKey() {
  return ['api', '/api/articles/{id}/unpublish', 'PUT'] as const
}

export function getPutApiArticlesIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiArticlesIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.articles(params).unpublish.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiArticlesIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[1]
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
    const mutationDefaults = getPutApiArticlesIdUnpublishMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiArticlesSemanticSearchQueryKey(
  options: Parameters<typeof client.api.articles.semantic_search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/semantic_search', keyArgs] as const
}

export function getApiArticlesSemanticSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.articles.semantic_search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesSemanticSearchQueryKey>
  >({
    queryKey: getApiArticlesSemanticSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.semantic_search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticlesSemanticSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticlesSemanticSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.articles.semantic_search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiArticlesSemanticSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiArticlesPreviewMutationKey() {
  return ['api', '/api/articles/preview', 'POST'] as const
}

export function getPostApiArticlesPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.articles.preview.post>[0]
      options?: Parameters<typeof client.api.articles.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiArticlesPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.articles.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiArticlesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.articles.preview.post>[0]
            options?: Parameters<typeof client.api.articles.preview.post>[1]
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
    const mutationDefaults = getPostApiArticlesPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSegmentsQueryKey(options?: Parameters<typeof client.api.segments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/segments', keyArgs] as const
}

export function getApiSegmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSegmentsQueryKey>
  >({
    queryKey: getApiSegmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSegments<
  TData = Extract<Awaited<ReturnType<typeof client.api.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.segments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.segments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSegmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.segments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSegmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiSegmentsMutationKey() {
  return ['api', '/api/segments', 'POST'] as const
}

export function getPostApiSegmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.segments.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.segments.post>[0]
      options?: Parameters<typeof client.api.segments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.segments.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.segments.post>[0]
            options?: Parameters<typeof client.api.segments.post>[1]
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
    const mutationDefaults = getPostApiSegmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSegmentsIdQueryKey(params: Parameters<typeof client.api.segments>[0]) {
  return ['api', '/api/segments/{id}', params] as const
}

export function getApiSegmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: Parameters<ReturnType<typeof client.api.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSegmentsIdQueryKey>
  >({
    queryKey: getApiSegmentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSegmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.segments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSegmentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.segments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSegmentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiSegmentsIdMutationKey() {
  return ['api', '/api/segments/{id}', 'DELETE'] as const
}

export function getDeleteApiSegmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.segments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.segments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.segments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSegmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.segments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.segments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.segments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.segments>['delete']>[1]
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
    const mutationDefaults = getDeleteApiSegmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSegmentsIdUsersQueryKey(
  params: Parameters<typeof client.api.segments>[0],
  options?: Parameters<ReturnType<typeof client.api.segments>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/segments/{id}/users', params, keyArgs] as const
}

export function getApiSegmentsIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: Parameters<ReturnType<typeof client.api.segments>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSegmentsIdUsersQueryKey>
  >({
    queryKey: getApiSegmentsIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .segments(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSegmentsIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.segments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSegmentsIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.segments>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSegmentsIdUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiSegmentsIdAddUsersMutationKey() {
  return ['api', '/api/segments/{id}/add_users', 'PUT'] as const
}

export function getPutApiSegmentsIdAddUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['add_users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.segments>['add_users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSegmentsIdAddUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.segments(params).add_users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiSegmentsIdAddUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['add_users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.segments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.segments>['add_users']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[1]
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
    const mutationDefaults = getPutApiSegmentsIdAddUsersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiSegmentsIdRemoveUsersMutationKey() {
  return ['api', '/api/segments/{id}/remove_users', 'PUT'] as const
}

export function getPutApiSegmentsIdRemoveUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['remove_users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.segments>['remove_users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSegmentsIdRemoveUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.segments(params).remove_users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiSegmentsIdRemoveUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['remove_users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.segments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.segments>['remove_users']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[1]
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
    const mutationDefaults = getPutApiSegmentsIdRemoveUsersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBadgeAchievementsQueryKey(
  options?: Parameters<typeof client.api.badge_achievements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/badge_achievements', keyArgs] as const
}

export function getApiBadgeAchievementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.badge_achievements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.badge_achievements.get>>['error'], null>,
>(options?: Parameters<typeof client.api.badge_achievements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.badge_achievements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBadgeAchievementsQueryKey>
  >({
    queryKey: getApiBadgeAchievementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.badge_achievements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBadgeAchievements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.badge_achievements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.badge_achievements.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.badge_achievements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBadgeAchievementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.badge_achievements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBadgeAchievementsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiBadgeAchievementsMutationKey() {
  return ['api', '/api/badge_achievements', 'POST'] as const
}

export function getPostApiBadgeAchievementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badge_achievements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.badge_achievements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.badge_achievements.post>[0]
      options?: Parameters<typeof client.api.badge_achievements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBadgeAchievementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.badge_achievements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBadgeAchievements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badge_achievements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.badge_achievements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.badge_achievements.post>[0]
            options?: Parameters<typeof client.api.badge_achievements.post>[1]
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
    const mutationDefaults = getPostApiBadgeAchievementsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBadgeAchievementsIdQueryKey(
  params: Parameters<typeof client.api.badge_achievements>[0],
) {
  return ['api', '/api/badge_achievements/{id}', params] as const
}

export function getApiBadgeAchievementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.badge_achievements>[0],
  options?: Parameters<ReturnType<typeof client.api.badge_achievements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBadgeAchievementsIdQueryKey>
  >({
    queryKey: getApiBadgeAchievementsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .badge_achievements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBadgeAchievementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.badge_achievements>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBadgeAchievementsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.badge_achievements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBadgeAchievementsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiBadgeAchievementsIdMutationKey() {
  return ['api', '/api/badge_achievements/{id}', 'DELETE'] as const
}

export function getDeleteApiBadgeAchievementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.badge_achievements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBadgeAchievementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.badge_achievements(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiBadgeAchievementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.badge_achievements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[1]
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
    const mutationDefaults = getDeleteApiBadgeAchievementsIdMutationOptions<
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

export function getApiBadgesQueryKey(options?: Parameters<typeof client.api.badges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/badges', keyArgs] as const
}

export function getApiBadgesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.badges.get>>['error'], null>,
>(options?: Parameters<typeof client.api.badges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.badges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBadgesQueryKey>
  >({
    queryKey: getApiBadgesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.badges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBadges<
  TData = Extract<Awaited<ReturnType<typeof client.api.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.badges.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.badges.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiBadgesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.badges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBadgesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiBadgesMutationKey() {
  return ['api', '/api/badges', 'POST'] as const
}

export function getPostApiBadgesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.badges.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.badges.post>[0]
      options?: Parameters<typeof client.api.badges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBadgesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.badges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBadges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.badges.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.badges.post>[0]
            options?: Parameters<typeof client.api.badges.post>[1]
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
    const mutationDefaults = getPostApiBadgesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBadgesIdQueryKey(params: Parameters<typeof client.api.badges>[0]) {
  return ['api', '/api/badges/{id}', params] as const
}

export function getApiBadgesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.badges>[0],
  options?: Parameters<ReturnType<typeof client.api.badges>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBadgesIdQueryKey>
  >({
    queryKey: getApiBadgesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .badges(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBadgesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.badges>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBadgesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.badges>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBadgesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiBadgesIdMutationKey() {
  return ['api', '/api/badges/{id}', 'DELETE'] as const
}

export function getDeleteApiBadgesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badges>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.badges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.badges>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.badges>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.badges>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBadgesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.badges(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiBadgesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badges>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.badges>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.badges>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.badges>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.badges>['delete']>[1]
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
    const mutationDefaults = getDeleteApiBadgesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiBadgesIdMutationKey() {
  return ['api', '/api/badges/{id}', 'PATCH'] as const
}

export function getPatchApiBadgesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badges>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.badges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.badges>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.badges>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.badges>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiBadgesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.badges(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiBadgesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badges>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.badges>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.badges>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.badges>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.badges>['patch']>[1]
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
    const mutationDefaults = getPatchApiBadgesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBillboardCampaignsQueryKey() {
  return ['api', '/api/billboard_campaigns'] as const
}

export function getApiBillboardCampaignsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>['error'], null>,
>(options?: Parameters<typeof client.api.billboard_campaigns.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBillboardCampaignsQueryKey>
  >({
    queryKey: getApiBillboardCampaignsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.billboard_campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBillboardCampaigns<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBillboardCampaignsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.billboard_campaigns.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBillboardCampaignsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiBillboardCampaignsMutationKey() {
  return ['api', '/api/billboard_campaigns', 'POST'] as const
}

export function getPostApiBillboardCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboard_campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.billboard_campaigns.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.billboard_campaigns.post>[0]
      options?: Parameters<typeof client.api.billboard_campaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBillboardCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.billboard_campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBillboardCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboard_campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.billboard_campaigns.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.billboard_campaigns.post>[0]
            options?: Parameters<typeof client.api.billboard_campaigns.post>[1]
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
    const mutationDefaults = getPostApiBillboardCampaignsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBillboardCampaignsIdQueryKey(
  params: Parameters<typeof client.api.billboard_campaigns>[0],
) {
  return ['api', '/api/billboard_campaigns/{id}', params] as const
}

export function getApiBillboardCampaignsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboard_campaigns>[0],
  options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBillboardCampaignsIdQueryKey>
  >({
    queryKey: getApiBillboardCampaignsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .billboard_campaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBillboardCampaignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.billboard_campaigns>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBillboardCampaignsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBillboardCampaignsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiBillboardCampaignsIdMutationKey() {
  return ['api', '/api/billboard_campaigns/{id}', 'PUT'] as const
}

export function getPutApiBillboardCampaignsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.billboard_campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBillboardCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.billboard_campaigns(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiBillboardCampaignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.billboard_campaigns>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[1]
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
    const mutationDefaults = getPutApiBillboardCampaignsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBillboardsQueryKey() {
  return ['api', '/api/billboards'] as const
}

export function getApiBillboardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.billboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.get>>['error'], null>,
>(options?: Parameters<typeof client.api.billboards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.billboards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBillboardsQueryKey>
  >({
    queryKey: getApiBillboardsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.billboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBillboards<
  TData = Extract<Awaited<ReturnType<typeof client.api.billboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.billboards.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiBillboardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.billboards.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBillboardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiBillboardsMutationKey() {
  return ['api', '/api/billboards', 'POST'] as const
}

export function getPostApiBillboardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.billboards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.billboards.post>[0]
      options?: Parameters<typeof client.api.billboards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBillboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.billboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBillboards<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.billboards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.billboards.post>[0]
            options?: Parameters<typeof client.api.billboards.post>[1]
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
    const mutationDefaults = getPostApiBillboardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBillboardsIdQueryKey(params: Parameters<typeof client.api.billboards>[0]) {
  return ['api', '/api/billboards/{id}', params] as const
}

export function getApiBillboardsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboards>[0],
  options?: Parameters<ReturnType<typeof client.api.billboards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBillboardsIdQueryKey>
  >({
    queryKey: getApiBillboardsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .billboards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBillboardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.billboards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBillboardsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.billboards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBillboardsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiBillboardsIdMutationKey() {
  return ['api', '/api/billboards/{id}', 'PUT'] as const
}

export function getPutApiBillboardsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.billboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.billboards>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.billboards>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.billboards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBillboardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.billboards(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiBillboardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.billboards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.billboards>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.billboards>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.billboards>['put']>[1]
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
    const mutationDefaults = getPutApiBillboardsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiBillboardsIdUnpublishMutationKey() {
  return ['api', '/api/billboards/{id}/unpublish', 'PUT'] as const
}

export function getPutApiBillboardsIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.billboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.billboards>['unpublish']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiBillboardsIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.billboards(params).unpublish.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiBillboardsIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.billboards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.billboards>['unpublish']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[1]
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
    const mutationDefaults = getPutApiBillboardsIdUnpublishMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiBillboardsPreviewMutationKey() {
  return ['api', '/api/billboards/preview', 'POST'] as const
}

export function getPostApiBillboardsPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.billboards.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.billboards.preview.post>[0]
      options?: Parameters<typeof client.api.billboards.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBillboardsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.billboards.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBillboardsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.billboards.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.billboards.preview.post>[0]
            options?: Parameters<typeof client.api.billboards.preview.post>[1]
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
    const mutationDefaults = getPostApiBillboardsPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCommentsQueryKey(options?: Parameters<typeof client.api.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comments', keyArgs] as const
}

export function getApiCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsQueryKey>
  >({
    queryKey: getApiCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCommentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiCommentsIdQueryKey(params: Parameters<typeof client.api.comments>[0]) {
  return ['api', '/api/comments/{id}', params] as const
}

export function getApiCommentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsIdQueryKey>
  >({
    queryKey: getApiCommentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCommentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCommentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostApiCommentsPreviewMutationKey() {
  return ['api', '/api/comments/preview', 'POST'] as const
}

export function getPostApiCommentsPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.comments.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.comments.preview.post>[0]
      options?: Parameters<typeof client.api.comments.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCommentsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comments.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCommentsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.comments.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.comments.preview.post>[0]
            options?: Parameters<typeof client.api.comments.preview.post>[1]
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
    const mutationDefaults = getPostApiCommentsPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiConceptsQueryKey(options?: Parameters<typeof client.api.concepts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/concepts', keyArgs] as const
}

export function getApiConceptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.concepts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.concepts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.concepts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.concepts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConceptsQueryKey>
  >({
    queryKey: getApiConceptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.concepts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiConcepts<
  TData = Extract<Awaited<ReturnType<typeof client.api.concepts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.concepts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.concepts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiConceptsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.concepts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiConceptsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiConceptsIdQueryKey(
  params: Parameters<typeof client.api.concepts>[0],
  options?: Parameters<ReturnType<typeof client.api.concepts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/concepts/{id}', params, keyArgs] as const
}

export function getApiConceptsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.concepts>[0],
  options?: Parameters<ReturnType<typeof client.api.concepts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConceptsIdQueryKey>
  >({
    queryKey: getApiConceptsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .concepts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiConceptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.concepts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiConceptsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.concepts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiConceptsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchApiConceptsIdMutationKey() {
  return ['api', '/api/concepts/{id}', 'PATCH'] as const
}

export function getPatchApiConceptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.concepts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.concepts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.concepts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.concepts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiConceptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.concepts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.concepts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.concepts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.concepts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.concepts>['patch']>[1]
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
    const mutationDefaults = getPatchApiConceptsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiConceptsIdArticlesQueryKey(
  params: Parameters<typeof client.api.concepts>[0],
  options?: Parameters<ReturnType<typeof client.api.concepts>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/concepts/{id}/articles', params, keyArgs] as const
}

export function getApiConceptsIdArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.concepts>[0],
  options?: Parameters<ReturnType<typeof client.api.concepts>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConceptsIdArticlesQueryKey>
  >({
    queryKey: getApiConceptsIdArticlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .concepts(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiConceptsIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.concepts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiConceptsIdArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.concepts>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiConceptsIdArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminConceptsQueryKey(
  options?: Parameters<typeof client.api.admin.concepts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/concepts', keyArgs] as const
}

export function getApiAdminConceptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.concepts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.concepts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.concepts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.concepts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminConceptsQueryKey>
  >({
    queryKey: getApiAdminConceptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.concepts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminConcepts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.concepts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.concepts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.concepts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminConceptsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.concepts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminConceptsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminConceptsMutationKey() {
  return ['api', '/api/admin/concepts', 'POST'] as const
}

export function getPostApiAdminConceptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.concepts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.concepts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.concepts.post>[0]
      options?: Parameters<typeof client.api.admin.concepts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminConceptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.concepts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminConcepts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.concepts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.concepts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.concepts.post>[0]
            options?: Parameters<typeof client.api.admin.concepts.post>[1]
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
    const mutationDefaults = getPostApiAdminConceptsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminConceptsIdQueryKey(
  params: Parameters<typeof client.api.admin.concepts>[0],
) {
  return ['api', '/api/admin/concepts/{id}', params] as const
}

export function getApiAdminConceptsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.concepts>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.concepts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminConceptsIdQueryKey>
  >({
    queryKey: getApiAdminConceptsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .concepts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminConceptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.concepts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminConceptsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.concepts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminConceptsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiAdminConceptsIdMutationKey() {
  return ['api', '/api/admin/concepts/{id}', 'DELETE'] as const
}

export function getDeleteApiAdminConceptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.concepts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminConceptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.concepts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.concepts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminConceptsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiAdminConceptsIdMutationKey() {
  return ['api', '/api/admin/concepts/{id}', 'PATCH'] as const
}

export function getPatchApiAdminConceptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.concepts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAdminConceptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.concepts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiAdminConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.concepts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[1]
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
    const mutationDefaults = getPatchApiAdminConceptsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminConceptsIdTriggerLookbackMutationKey() {
  return ['api', '/api/admin/concepts/{id}/trigger_lookback', 'POST'] as const
}

export function getPostApiAdminConceptsIdTriggerLookbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.concepts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminConceptsIdTriggerLookbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .concepts(params)
        .trigger_lookback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminConceptsIdTriggerLookback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.concepts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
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
    const mutationDefaults = getPostApiAdminConceptsIdTriggerLookbackMutationOptions<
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

export function getApiConceptsSearchQueryKey(
  options: Parameters<typeof client.api.concepts.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/concepts/search', keyArgs] as const
}

export function getApiConceptsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.concepts.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.concepts.search.get>>['error'], null>,
>(options: Parameters<typeof client.api.concepts.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.concepts.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConceptsSearchQueryKey>
  >({
    queryKey: getApiConceptsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.concepts.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiConceptsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.concepts.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.concepts.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.concepts.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiConceptsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.concepts.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiConceptsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiEventsQueryKey(options?: Parameters<typeof client.api.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/events', keyArgs] as const
}

export function getApiEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEventsQueryKey>
  >({
    queryKey: getApiEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiEventsMutationKey() {
  return ['api', '/api/events', 'POST'] as const
}

export function getPostApiEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.events.post>[0]
      options?: Parameters<typeof client.api.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.events.post>[0]
            options?: Parameters<typeof client.api.events.post>[1]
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
    const mutationDefaults = getPostApiEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiEventsIdQueryKey(params: Parameters<typeof client.api.events>[0]) {
  return ['api', '/api/events/{id}', params] as const
}

export function getApiEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: Parameters<ReturnType<typeof client.api.events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEventsIdQueryKey>
  >({
    queryKey: getApiEventsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiEventsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.events>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEventsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiEventsIdMutationKey() {
  return ['api', '/api/events/{id}', 'DELETE'] as const
}

export function getDeleteApiEventsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.events>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.events>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.events>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEventsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.events(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiEventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.events>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.events>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.events>['delete']>[1]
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
    const mutationDefaults = getDeleteApiEventsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiEventsIdMutationKey() {
  return ['api', '/api/events/{id}', 'PATCH'] as const
}

export function getPatchApiEventsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.events>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.events>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.events>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEventsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.events(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiEventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.events>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.events>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.events>['patch']>[1]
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
    const mutationDefaults = getPatchApiEventsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiEventsEventIdMembershipsQueryKey(
  params: Parameters<typeof client.api.events>[0],
) {
  return ['api', '/api/events/{event_id}/memberships', params] as const
}

export function getApiEventsEventIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: Parameters<ReturnType<typeof client.api.events>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEventsEventIdMembershipsQueryKey>
  >({
    queryKey: getApiEventsEventIdMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .events(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiEventsEventIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiEventsEventIdMembershipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.events>['memberships']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiEventsEventIdMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiEventsEventIdMembershipsMutationKey() {
  return ['api', '/api/events/{event_id}/memberships', 'POST'] as const
}

export function getPostApiEventsEventIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEventsEventIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.events(params).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiEventsEventIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[1]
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
    const mutationDefaults = getPostApiEventsEventIdMembershipsMutationOptions<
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

export function getDeleteApiEventsEventIdMembershipsIdMutationKey() {
  return ['api', '/api/events/{event_id}/memberships/{id}', 'DELETE'] as const
}

export function getDeleteApiEventsEventIdMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.events>[0],
  params2: Parameters<ReturnType<typeof client.api.events>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEventsEventIdMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .events(params)
        .memberships(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiEventsEventIdMembershipsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.events>[0],
  params2: () => Parameters<ReturnType<typeof client.api.events>['memberships']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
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
    const mutationDefaults = getDeleteApiEventsEventIdMembershipsIdMutationOptions<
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

export function getPatchApiEventsEventIdMembershipsIdMutationKey() {
  return ['api', '/api/events/{event_id}/memberships/{id}', 'PATCH'] as const
}

export function getPatchApiEventsEventIdMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.events>[0],
  params2: Parameters<ReturnType<typeof client.api.events>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEventsEventIdMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .events(params)
        .memberships(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiEventsEventIdMembershipsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.events>[0],
  params2: () => Parameters<ReturnType<typeof client.api.events>['memberships']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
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
    const mutationDefaults = getPatchApiEventsEventIdMembershipsIdMutationOptions<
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

export function getPatchApiFeedbackMessagesIdMutationKey() {
  return ['api', '/api/feedback_messages/{id}', 'PATCH'] as const
}

export function getPatchApiFeedbackMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.feedback_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.feedback_messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.feedback_messages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiFeedbackMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.feedback_messages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiFeedbackMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.feedback_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.feedback_messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.feedback_messages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[1]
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
    const mutationDefaults = getPatchApiFeedbackMessagesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiFollowsTagsQueryKey() {
  return ['api', '/api/follows/tags'] as const
}

export function getApiFollowsTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.follows.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFollowsTagsQueryKey>
  >({
    queryKey: getApiFollowsTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.follows.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiFollowsTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiFollowsTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.follows.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFollowsTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiFollowersUsersQueryKey(
  options?: Parameters<typeof client.api.followers.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/followers/users', keyArgs] as const
}

export function getApiFollowersUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.followers.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.followers.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.followers.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.followers.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFollowersUsersQueryKey>
  >({
    queryKey: getApiFollowersUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.followers.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiFollowersUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.followers.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.followers.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.followers.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFollowersUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.followers.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFollowersUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiFollowsMutationKey() {
  return ['api', '/api/follows', 'POST'] as const
}

export function getPostApiFollowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.follows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.follows.post>[0]
      options?: Parameters<typeof client.api.follows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFollowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.follows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFollows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.follows.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.follows.post>[0]
            options?: Parameters<typeof client.api.follows.post>[1]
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
    const mutationDefaults = getPostApiFollowsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiHealthChecksAppQueryKey() {
  return ['api', '/api/health_checks/app'] as const
}

export function getApiHealthChecksAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health_checks.app.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health_checks.app.get>>['error'], null>,
>(options?: Parameters<typeof client.api.health_checks.app.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.health_checks.app.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksAppQueryKey>
  >({
    queryKey: getApiHealthChecksAppQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health_checks.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiHealthChecksApp<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health_checks.app.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health_checks.app.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.health_checks.app.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiHealthChecksAppQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health_checks.app.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthChecksAppQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHealthChecksDatabaseQueryKey() {
  return ['api', '/api/health_checks/database'] as const
}

export function getApiHealthChecksDatabaseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health_checks.database.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health_checks.database.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.health_checks.database.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.health_checks.database.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksDatabaseQueryKey>
  >({
    queryKey: getApiHealthChecksDatabaseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health_checks.database.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiHealthChecksDatabase<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health_checks.database.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health_checks.database.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.health_checks.database.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiHealthChecksDatabaseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health_checks.database.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthChecksDatabaseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHealthChecksCacheQueryKey() {
  return ['api', '/api/health_checks/cache'] as const
}

export function getApiHealthChecksCacheQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health_checks.cache.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health_checks.cache.get>>['error'], null>,
>(options?: Parameters<typeof client.api.health_checks.cache.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.health_checks.cache.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksCacheQueryKey>
  >({
    queryKey: getApiHealthChecksCacheQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health_checks.cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiHealthChecksCache<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.health_checks.cache.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health_checks.cache.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.health_checks.cache.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiHealthChecksCacheQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health_checks.cache.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthChecksCacheQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiImagesMutationKey() {
  return ['api', '/api/images', 'POST'] as const
}

export function getPostApiImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.images.post>[0]
      options?: Parameters<typeof client.api.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiImages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.images.post>[0]
            options?: Parameters<typeof client.api.images.post>[1]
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
    const mutationDefaults = getPostApiImagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiImagesGenerateMutationKey() {
  return ['api', '/api/images/generate', 'POST'] as const
}

export function getPostApiImagesGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.images.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.images.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.images.generate.post>[0]
      options?: Parameters<typeof client.api.images.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiImagesGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.images.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiImagesGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.images.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.images.generate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.images.generate.post>[0]
            options?: Parameters<typeof client.api.images.generate.post>[1]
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
    const mutationDefaults = getPostApiImagesGenerateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiInstanceQueryKey() {
  return ['api', '/api/instance'] as const
}

export function getApiInstanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.get>>['error'], null>,
>(options?: Parameters<typeof client.api.instance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.instance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInstanceQueryKey>
  >({
    queryKey: getApiInstanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.instance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiInstance<
  TData = Extract<Awaited<ReturnType<typeof client.api.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.instance.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiInstanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.instance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiInstanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1OpenapiJsonQueryKey() {
  return ['api', '/api/v1/openapi.json'] as const
}

export function getApiV1OpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OpenapiJsonQueryKey>
  >({
    queryKey: getApiV1OpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1OpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1OpenapiJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['openapi.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1OpenapiJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['article_analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{organization_id}/article_analytics', params, keyArgs] as const
}

export function getApiOrganizationsOrganizationIdArticleAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['article_analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey>
  >({
    queryKey: getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .article_analytics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizationsOrganizationIdArticleAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['article_analytics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdArticleAnalyticsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiOrganizationsOrganizationIdArticleReactionsQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['article_reactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{organization_id}/article_reactions', params, keyArgs] as const
}

export function getApiOrganizationsOrganizationIdArticleReactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['article_reactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdArticleReactionsQueryKey>
  >({
    queryKey: getApiOrganizationsOrganizationIdArticleReactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .article_reactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizationsOrganizationIdArticleReactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsOrganizationIdArticleReactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['article_reactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdArticleReactionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiOrganizationsUsernameQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{username}', params] as const
}

export function getApiOrganizationsUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsUsernameQueryKey>
  >({
    queryKey: getApiOrganizationsUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizationsUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsUsernameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{organization_id_or_username}/users', params, keyArgs] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey>
  >({
    queryKey: getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizationsOrganizationIdOrUsernameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdOrUsernameUsersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{organization_id_or_username}/listings', params] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameListingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['listings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey>
  >({
    queryKey: getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizationsOrganizationIdOrUsernameListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['listings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdOrUsernameListingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/organizations/{organization_id_or_username}/articles',
    params,
    keyArgs,
  ] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey>
  >({
    queryKey: getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizationsOrganizationIdOrUsernameArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdOrUsernameArticlesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiOrganizationsQueryKey(
  options?: Parameters<typeof client.api.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations', keyArgs] as const
}

export function getApiOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.api.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsQueryKey>
  >({
    queryKey: getApiOrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.organizations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.organizations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOrganizationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiOrganizationsMutationKey() {
  return ['api', '/api/organizations', 'POST'] as const
}

export function getPostApiOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.organizations.post>[0]
      options?: Parameters<typeof client.api.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.organizations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.organizations.post>[0]
            options?: Parameters<typeof client.api.organizations.post>[1]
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
    const mutationDefaults = getPostApiOrganizationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiOrganizationsIdQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{id}', params] as const
}

export function getApiOrganizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsIdQueryKey>
  >({
    queryKey: getApiOrganizationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrganizationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/{id}', 'PUT'] as const
}

export function getPutApiOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.organizations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.organizations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.organizations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.organizations>['put']>[1]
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
    const mutationDefaults = getPutApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/{id}', 'DELETE'] as const
}

export function getDeleteApiOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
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
    const mutationDefaults = getDeleteApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPagesQueryKey(options?: Parameters<typeof client.api.pages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pages', keyArgs] as const
}

export function getApiPagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.pages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPagesQueryKey>
  >({
    queryKey: getApiPagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPages<
  TData = Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiPagesMutationKey() {
  return ['api', '/api/pages', 'POST'] as const
}

export function getPostApiPagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pages.post>[0]
      options?: Parameters<typeof client.api.pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.pages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.pages.post>[0]
            options?: Parameters<typeof client.api.pages.post>[1]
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
    const mutationDefaults = getPostApiPagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPagesIdQueryKey(params: Parameters<typeof client.api.pages>[0]) {
  return ['api', '/api/pages/{id}', params] as const
}

export function getApiPagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPagesIdQueryKey>
  >({
    queryKey: getApiPagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .pages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPagesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPagesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiPagesIdMutationKey() {
  return ['api', '/api/pages/{id}', 'PUT'] as const
}

export function getPutApiPagesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.pages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiPagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.pages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.pages>['put']>[1]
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
    const mutationDefaults = getPutApiPagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiPagesIdMutationKey() {
  return ['api', '/api/pages/{id}', 'DELETE'] as const
}

export function getDeleteApiPagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.pages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.pages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiPagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.pages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.pages>['delete']>[1]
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
    const mutationDefaults = getDeleteApiPagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiPagesPreviewMutationKey() {
  return ['api', '/api/pages/preview', 'POST'] as const
}

export function getPostApiPagesPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pages.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pages.preview.post>[0]
      options?: Parameters<typeof client.api.pages.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPagesPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pages.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPagesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pages.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pages.preview.post>[0]
            options?: Parameters<typeof client.api.pages.preview.post>[1]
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
    const mutationDefaults = getPostApiPagesPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPodcastEpisodesQueryKey(
  options?: Parameters<typeof client.api.podcast_episodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcast_episodes', keyArgs] as const
}

export function getApiPodcastEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.podcast_episodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPodcastEpisodesQueryKey>
  >({
    queryKey: getApiPodcastEpisodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.podcast_episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPodcastEpisodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPodcastEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.podcast_episodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPodcastEpisodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiProfileImagesUsernameQueryKey(
  params: Parameters<typeof client.api.profile_images>[0],
) {
  return ['api', '/api/profile_images/{username}', params] as const
}

export function getApiProfileImagesUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.profile_images>[0],
  options?: Parameters<ReturnType<typeof client.api.profile_images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProfileImagesUsernameQueryKey>
  >({
    queryKey: getApiProfileImagesUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .profile_images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiProfileImagesUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.profile_images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiProfileImagesUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.profile_images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiProfileImagesUsernameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiReactionsToggleMutationKey() {
  return ['api', '/api/reactions/toggle', 'POST'] as const
}

export function getPostApiReactionsToggleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.toggle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactions.toggle.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.reactions.toggle.post>[0]
      options: Parameters<typeof client.api.reactions.toggle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReactionsToggleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reactions.toggle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiReactionsToggle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.toggle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.reactions.toggle.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.reactions.toggle.post>[0]
            options: Parameters<typeof client.api.reactions.toggle.post>[1]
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
    const mutationDefaults = getPostApiReactionsToggleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiReactionsMutationKey() {
  return ['api', '/api/reactions', 'POST'] as const
}

export function getPostApiReactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactions.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.reactions.post>[0]
      options: Parameters<typeof client.api.reactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiReactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.reactions.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.reactions.post>[0]
            options: Parameters<typeof client.api.reactions.post>[1]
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
    const mutationDefaults = getPostApiReactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiReadinglistQueryKey(
  options?: Parameters<typeof client.api.readinglist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/readinglist', keyArgs] as const
}

export function getApiReadinglistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.readinglist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.readinglist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReadinglistQueryKey>
  >({
    queryKey: getApiReadinglistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.readinglist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiReadinglist<
  TData = Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.readinglist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiReadinglistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.readinglist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiReadinglistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiRecommendedArticlesListsQueryKey(
  options?: Parameters<typeof client.api.recommended_articles_lists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/recommended_articles_lists', keyArgs] as const
}

export function getApiRecommendedArticlesListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.recommended_articles_lists.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRecommendedArticlesListsQueryKey>
  >({
    queryKey: getApiRecommendedArticlesListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.recommended_articles_lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRecommendedArticlesLists<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRecommendedArticlesListsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.recommended_articles_lists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRecommendedArticlesListsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiRecommendedArticlesListsMutationKey() {
  return ['api', '/api/recommended_articles_lists', 'POST'] as const
}

export function getPostApiRecommendedArticlesListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.recommended_articles_lists.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.recommended_articles_lists.post>[0]
      options?: Parameters<typeof client.api.recommended_articles_lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRecommendedArticlesListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.recommended_articles_lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRecommendedArticlesLists<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.recommended_articles_lists.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.recommended_articles_lists.post>[0]
            options?: Parameters<typeof client.api.recommended_articles_lists.post>[1]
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
    const mutationDefaults = getPostApiRecommendedArticlesListsMutationOptions<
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

export function getApiRecommendedArticlesListsIdQueryKey(
  params: Parameters<typeof client.api.recommended_articles_lists>[0],
) {
  return ['api', '/api/recommended_articles_lists/{id}', params] as const
}

export function getApiRecommendedArticlesListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.recommended_articles_lists>[0],
  options?: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRecommendedArticlesListsIdQueryKey>
  >({
    queryKey: getApiRecommendedArticlesListsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .recommended_articles_lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiRecommendedArticlesListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.recommended_articles_lists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRecommendedArticlesListsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRecommendedArticlesListsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchApiRecommendedArticlesListsIdMutationKey() {
  return ['api', '/api/recommended_articles_lists/{id}', 'PATCH'] as const
}

export function getPatchApiRecommendedArticlesListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.recommended_articles_lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiRecommendedArticlesListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .recommended_articles_lists(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiRecommendedArticlesListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.recommended_articles_lists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.recommended_articles_lists>['patch']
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
    const mutationDefaults = getPatchApiRecommendedArticlesListsIdMutationOptions<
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

export function getApiRelatedArticlesQueryKey(
  options: Parameters<typeof client.api.related_articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/related_articles', keyArgs] as const
}

export function getApiRelatedArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.related_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.related_articles.get>>['error'], null>,
>(options: Parameters<typeof client.api.related_articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.related_articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRelatedArticlesQueryKey>
  >({
    queryKey: getApiRelatedArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.related_articles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRelatedArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.related_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.related_articles.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.related_articles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRelatedArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.related_articles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiRelatedArticlesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminRequestRedirectsQueryKey(
  options?: Parameters<typeof client.api.admin.request_redirects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/request_redirects', keyArgs] as const
}

export function getApiAdminRequestRedirectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.admin.request_redirects.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminRequestRedirectsQueryKey>
  >({
    queryKey: getApiAdminRequestRedirectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.request_redirects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminRequestRedirects<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminRequestRedirectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.request_redirects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminRequestRedirectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminRequestRedirectsMutationKey() {
  return ['api', '/api/admin/request_redirects', 'POST'] as const
}

export function getPostApiAdminRequestRedirectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.request_redirects.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.request_redirects.post>[0]
      options?: Parameters<typeof client.api.admin.request_redirects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminRequestRedirectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.request_redirects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminRequestRedirects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.request_redirects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.request_redirects.post>[0]
            options?: Parameters<typeof client.api.admin.request_redirects.post>[1]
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
    const mutationDefaults = getPostApiAdminRequestRedirectsMutationOptions<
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

export function getApiAdminRequestRedirectsIdQueryKey(
  params: Parameters<typeof client.api.admin.request_redirects>[0],
) {
  return ['api', '/api/admin/request_redirects/{id}', params] as const
}

export function getApiAdminRequestRedirectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.request_redirects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminRequestRedirectsIdQueryKey>
  >({
    queryKey: getApiAdminRequestRedirectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .request_redirects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminRequestRedirectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.request_redirects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminRequestRedirectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminRequestRedirectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiAdminRequestRedirectsIdMutationKey() {
  return ['api', '/api/admin/request_redirects/{id}', 'DELETE'] as const
}

export function getDeleteApiAdminRequestRedirectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.request_redirects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminRequestRedirectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.request_redirects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminRequestRedirectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.request_redirects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminRequestRedirectsIdMutationOptions<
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

export function getPatchApiAdminRequestRedirectsIdMutationKey() {
  return ['api', '/api/admin/request_redirects/{id}', 'PATCH'] as const
}

export function getPatchApiAdminRequestRedirectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.request_redirects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAdminRequestRedirectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.request_redirects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiAdminRequestRedirectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.request_redirects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[1]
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
    const mutationDefaults = getPatchApiAdminRequestRedirectsIdMutationOptions<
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

export function getApiSubforemsQueryKey() {
  return ['api', '/api/subforems'] as const
}

export function getApiSubforemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.subforems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.subforems.get>>['error'], null>,
>(options?: Parameters<typeof client.api.subforems.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.subforems.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubforemsQueryKey>
  >({
    queryKey: getApiSubforemsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.subforems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSubforems<
  TData = Extract<Awaited<ReturnType<typeof client.api.subforems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.subforems.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.subforems.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubforemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.subforems.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSubforemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiSurveysQueryKey(options?: Parameters<typeof client.api.surveys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/surveys', keyArgs] as const
}

export function getApiSurveysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.surveys.get>>['error'], null>,
>(options?: Parameters<typeof client.api.surveys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.surveys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSurveysQueryKey>
  >({
    queryKey: getApiSurveysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.surveys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSurveys<
  TData = Extract<Awaited<ReturnType<typeof client.api.surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.surveys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.surveys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSurveysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.surveys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSurveysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiSurveysMutationKey() {
  return ['api', '/api/surveys', 'POST'] as const
}

export function getPostApiSurveysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.surveys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.surveys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.surveys.post>[0]
      options?: Parameters<typeof client.api.surveys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSurveysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.surveys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSurveys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.surveys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.surveys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.surveys.post>[0]
            options?: Parameters<typeof client.api.surveys.post>[1]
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
    const mutationDefaults = getPostApiSurveysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSurveysIdOrSlugQueryKey(params: Parameters<typeof client.api.surveys>[0]) {
  return ['api', '/api/surveys/{id_or_slug}', params] as const
}

export function getApiSurveysIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: Parameters<ReturnType<typeof client.api.surveys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSurveysIdOrSlugQueryKey>
  >({
    queryKey: getApiSurveysIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .surveys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSurveysIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.surveys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSurveysIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.surveys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSurveysIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiSurveysIdOrSlugMutationKey() {
  return ['api', '/api/surveys/{id_or_slug}', 'DELETE'] as const
}

export function getDeleteApiSurveysIdOrSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.surveys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.surveys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSurveysIdOrSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.surveys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiSurveysIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.surveys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.surveys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[1]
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
    const mutationDefaults = getDeleteApiSurveysIdOrSlugMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiSurveysIdOrSlugMutationKey() {
  return ['api', '/api/surveys/{id_or_slug}', 'PATCH'] as const
}

export function getPatchApiSurveysIdOrSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.surveys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.surveys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.surveys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.surveys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSurveysIdOrSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.surveys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiSurveysIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.surveys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.surveys>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.surveys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.surveys>['patch']>[1]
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
    const mutationDefaults = getPatchApiSurveysIdOrSlugMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSurveysIdOrSlugPollVotesQueryKey(
  params: Parameters<typeof client.api.surveys>[0],
  options?: Parameters<ReturnType<typeof client.api.surveys>['poll_votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/surveys/{id_or_slug}/poll_votes', params, keyArgs] as const
}

export function getApiSurveysIdOrSlugPollVotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: Parameters<ReturnType<typeof client.api.surveys>['poll_votes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSurveysIdOrSlugPollVotesQueryKey>
  >({
    queryKey: getApiSurveysIdOrSlugPollVotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .surveys(params)
        .poll_votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSurveysIdOrSlugPollVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.surveys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSurveysIdOrSlugPollVotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.surveys>['poll_votes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSurveysIdOrSlugPollVotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiSurveysIdOrSlugPollTextResponsesQueryKey(
  params: Parameters<typeof client.api.surveys>[0],
  options?: Parameters<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/surveys/{id_or_slug}/poll_text_responses', params, keyArgs] as const
}

export function getApiSurveysIdOrSlugPollTextResponsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: Parameters<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSurveysIdOrSlugPollTextResponsesQueryKey>
  >({
    queryKey: getApiSurveysIdOrSlugPollTextResponsesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .surveys(params)
        .poll_text_responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSurveysIdOrSlugPollTextResponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.surveys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSurveysIdOrSlugPollTextResponsesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSurveysIdOrSlugPollTextResponsesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiTagsQueryKey(options?: Parameters<typeof client.api.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags', keyArgs] as const
}

export function getApiTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >({
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiTagsMutationKey() {
  return ['api', '/api/tags', 'POST'] as const
}

export function getPostApiTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tags.post>[0]
      options?: Parameters<typeof client.api.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.tags.post>[0]
            options?: Parameters<typeof client.api.tags.post>[1]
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
    const mutationDefaults = getPostApiTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTagsSupportedQueryKey() {
  return ['api', '/api/tags/supported'] as const
}

export function getApiTagsSupportedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.tags.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.supported.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.supported.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.supported.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsSupportedQueryKey>
  >({
    queryKey: getApiTagsSupportedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTagsSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.tags.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.supported.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.tags.supported.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTagsSupportedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.supported.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTagsSupportedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiTagsIdMutationKey() {
  return ['api', '/api/tags/{id}', 'PUT'] as const
}

export function getPutApiTagsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tags>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.tags>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tags>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.tags>['put']>[1]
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
    const mutationDefaults = getPutApiTagsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiTagsIdModeratorsMutationKey() {
  return ['api', '/api/tags/{id}/moderators', 'POST'] as const
}

export function getPostApiTagsIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTagsIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags(params).moderators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTagsIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[1]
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
    const mutationDefaults = getPostApiTagsIdModeratorsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiTagsIdModeratorsMutationKey() {
  return ['api', '/api/tags/{id}/moderators', 'DELETE'] as const
}

export function getDeleteApiTagsIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTagsIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags(params).moderators.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTagsIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[1]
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
    const mutationDefaults = getDeleteApiTagsIdModeratorsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTrendsQueryKey(options?: Parameters<typeof client.api.trends.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/trends', keyArgs] as const
}

export function getApiTrendsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.trends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.trends.get>>['error'], null>,
>(options?: Parameters<typeof client.api.trends.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.trends.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTrendsQueryKey>
  >({
    queryKey: getApiTrendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.trends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTrends<
  TData = Extract<Awaited<ReturnType<typeof client.api.trends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.trends.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.trends.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTrendsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.trends.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTrendsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTrendsIdOrSlugQueryKey(params: Parameters<typeof client.api.trends>[0]) {
  return ['api', '/api/trends/{id_or_slug}', params] as const
}

export function getApiTrendsIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.trends>[0],
  options?: Parameters<ReturnType<typeof client.api.trends>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTrendsIdOrSlugQueryKey>
  >({
    queryKey: getApiTrendsIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .trends(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTrendsIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.trends>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTrendsIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.trends>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTrendsIdOrSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTrendsTrendIdOrSlugArticlesQueryKey(
  params: Parameters<typeof client.api.trends>[0],
  options?: Parameters<ReturnType<typeof client.api.trends>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/trends/{trend_id_or_slug}/articles', params, keyArgs] as const
}

export function getApiTrendsTrendIdOrSlugArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.trends>[0],
  options?: Parameters<ReturnType<typeof client.api.trends>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTrendsTrendIdOrSlugArticlesQueryKey>
  >({
    queryKey: getApiTrendsTrendIdOrSlugArticlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .trends(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTrendsTrendIdOrSlugArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.trends>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTrendsTrendIdOrSlugArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.trends>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTrendsTrendIdOrSlugArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiUsersIdSuspendMutationKey() {
  return ['api', '/api/users/{id}/suspend', 'PUT'] as const
}

export function getPutApiUsersIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).suspend.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiUsersIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[1]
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
    const mutationDefaults = getPutApiUsersIdSuspendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiUsersIdLimitedMutationKey() {
  return ['api', '/api/users/{id}/limited', 'PUT'] as const
}

export function getPutApiUsersIdLimitedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdLimitedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).limited.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiUsersIdLimited<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[1]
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
    const mutationDefaults = getPutApiUsersIdLimitedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiUsersIdLimitedMutationKey() {
  return ['api', '/api/users/{id}/limited', 'DELETE'] as const
}

export function getDeleteApiUsersIdLimitedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdLimitedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).limited.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiUsersIdLimited<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[1]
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
    const mutationDefaults = getDeleteApiUsersIdLimitedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiUsersIdSpamMutationKey() {
  return ['api', '/api/users/{id}/spam', 'PUT'] as const
}

export function getPutApiUsersIdSpamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdSpamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).spam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiUsersIdSpam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[1]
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
    const mutationDefaults = getPutApiUsersIdSpamMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiUsersIdSpamMutationKey() {
  return ['api', '/api/users/{id}/spam', 'DELETE'] as const
}

export function getDeleteApiUsersIdSpamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdSpamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).spam.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiUsersIdSpam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[1]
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
    const mutationDefaults = getDeleteApiUsersIdSpamMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiUsersIdTrustedMutationKey() {
  return ['api', '/api/users/{id}/trusted', 'PUT'] as const
}

export function getPutApiUsersIdTrustedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdTrustedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).trusted.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiUsersIdTrusted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[1]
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
    const mutationDefaults = getPutApiUsersIdTrustedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiUsersIdTrustedMutationKey() {
  return ['api', '/api/users/{id}/trusted', 'DELETE'] as const
}

export function getDeleteApiUsersIdTrustedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdTrustedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).trusted.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiUsersIdTrusted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[1]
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
    const mutationDefaults = getDeleteApiUsersIdTrustedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiUsersIdBaseSubscriberMutationKey() {
  return ['api', '/api/users/{id}/base_subscriber', 'PUT'] as const
}

export function getPutApiUsersIdBaseSubscriberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdBaseSubscriberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).base_subscriber.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiUsersIdBaseSubscriber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[1]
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
    const mutationDefaults = getPutApiUsersIdBaseSubscriberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiUsersIdBaseSubscriberMutationKey() {
  return ['api', '/api/users/{id}/base_subscriber', 'DELETE'] as const
}

export function getDeleteApiUsersIdBaseSubscriberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdBaseSubscriberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).base_subscriber.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiUsersIdBaseSubscriber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.users>['base_subscriber']['delete']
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
    const mutationDefaults = getDeleteApiUsersIdBaseSubscriberMutationOptions<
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

export function getApiUsersMeQueryKey() {
  return ['api', '/api/users/me'] as const
}

export function getApiUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersMeQueryKey>
  >({
    queryKey: getApiUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsersMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiUsersIdQueryKey(params: Parameters<typeof client.api.users>[0]) {
  return ['api', '/api/users/{id}', params] as const
}

export function getApiUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdQueryKey>
  >({
    queryKey: getApiUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiUsersSearchQueryKey(
  options: Parameters<typeof client.api.users.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/search', keyArgs] as const
}

export function getApiUsersSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.search.get>>['error'], null>,
>(options: Parameters<typeof client.api.users.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersSearchQueryKey>
  >({
    queryKey: getApiUsersSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUsersSearch<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsersSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.users.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiUsersSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiUsersIdUnpublishMutationKey() {
  return ['api', '/api/users/{id}/unpublish', 'PUT'] as const
}

export function getPutApiUsersIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).unpublish.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiUsersIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[1]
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
    const mutationDefaults = getPutApiUsersIdUnpublishMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminUsersQueryKey(
  options?: Parameters<typeof client.api.admin.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/users', keyArgs] as const
}

export function getApiAdminUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersQueryKey>
  >({
    queryKey: getApiAdminUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminUsersMutationKey() {
  return ['api', '/api/admin/users', 'POST'] as const
}

export function getPostApiAdminUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.users.post>[0]
      options?: Parameters<typeof client.api.admin.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.users.post>[0]
            options?: Parameters<typeof client.api.admin.users.post>[1]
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
    const mutationDefaults = getPostApiAdminUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminUsersIdQueryKey(params: Parameters<typeof client.api.admin.users>[0]) {
  return ['api', '/api/admin/users/{id}', params] as const
}

export function getApiAdminUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersIdQueryKey>
  >({
    queryKey: getApiAdminUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchApiAdminUsersIdMutationKey() {
  return ['api', '/api/admin/users/{id}', 'PATCH'] as const
}

export function getPatchApiAdminUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAdminUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[1]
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
    const mutationDefaults = getPatchApiAdminUsersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiAdminUsersIdEmailMutationKey() {
  return ['api', '/api/admin/users/{id}/email', 'PUT'] as const
}

export function getPutApiAdminUsersIdEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['email']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUsersIdEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users(params).email.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminUsersIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['email']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[1]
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
    const mutationDefaults = getPutApiAdminUsersIdEmailMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiAdminUsersIdStatusMutationKey() {
  return ['api', '/api/admin/users/{id}/status', 'PUT'] as const
}

export function getPutApiAdminUsersIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUsersIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminUsersIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[1]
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
    const mutationDefaults = getPutApiAdminUsersIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiAdminUsersIdNotificationSettingsMutationKey() {
  return ['api', '/api/admin/users/{id}/notification_settings', 'PUT'] as const
}

export function getPutApiAdminUsersIdNotificationSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.users>['notification_settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.admin.users>['notification_settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.users>['notification_settings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.admin.users>['notification_settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUsersIdNotificationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .users(params)
        .notification_settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminUsersIdNotificationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.users>['notification_settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.users>['notification_settings']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.admin.users>['notification_settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.users>['notification_settings']['put']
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
    const mutationDefaults = getPutApiAdminUsersIdNotificationSettingsMutationOptions<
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

export function getPostApiAdminUsersIdMergeMutationKey() {
  return ['api', '/api/admin/users/{id}/merge', 'POST'] as const
}

export function getPostApiAdminUsersIdMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users(params).merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUsersIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['merge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[1]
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
    const mutationDefaults = getPostApiAdminUsersIdMergeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminUsersUserIdNotesQueryKey(
  params: Parameters<typeof client.api.admin.users>[0],
) {
  return ['api', '/api/admin/users/{user_id}/notes', params] as const
}

export function getApiAdminUsersUserIdNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersUserIdNotesQueryKey>
  >({
    queryKey: getApiAdminUsersUserIdNotesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .users(params)
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUsersUserIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUsersUserIdNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminUsersUserIdNotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminUsersUserIdNotesMutationKey() {
  return ['api', '/api/admin/users/{user_id}/notes', 'POST'] as const
}

export function getPostApiAdminUsersUserIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersUserIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users(params).notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUsersUserIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[1]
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
    const mutationDefaults = getPostApiAdminUsersUserIdNotesMutationOptions<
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

export function getApiAdminUsersUserIdIdentitiesQueryKey(
  params: Parameters<typeof client.api.admin.users>[0],
) {
  return ['api', '/api/admin/users/{user_id}/identities', params] as const
}

export function getApiAdminUsersUserIdIdentitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersUserIdIdentitiesQueryKey>
  >({
    queryKey: getApiAdminUsersUserIdIdentitiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .users(params)
        .identities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUsersUserIdIdentities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUsersUserIdIdentitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminUsersUserIdIdentitiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminUsersUserIdIdentitiesMutationKey() {
  return ['api', '/api/admin/users/{user_id}/identities', 'POST'] as const
}

export function getPostApiAdminUsersUserIdIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersUserIdIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users(params).identities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUsersUserIdIdentities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[1]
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
    const mutationDefaults = getPostApiAdminUsersUserIdIdentitiesMutationOptions<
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

export function getDeleteApiAdminUsersUserIdIdentitiesIdMutationKey() {
  return ['api', '/api/admin/users/{user_id}/identities/{id}', 'DELETE'] as const
}

export function getDeleteApiAdminUsersUserIdIdentitiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.users>['identities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminUsersUserIdIdentitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .users(params)
        .identities(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminUsersUserIdIdentitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.users>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.users>['identities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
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
    const mutationDefaults = getDeleteApiAdminUsersUserIdIdentitiesIdMutationOptions<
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

export function getPostApiAdminUsersIdentitiesBulkMutationKey() {
  return ['api', '/api/admin/users/identities/bulk', 'POST'] as const
}

export function getPostApiAdminUsersIdentitiesBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.users.identities.bulk.post>[0]
      options?: Parameters<typeof client.api.admin.users.identities.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersIdentitiesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users.identities.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUsersIdentitiesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.users.identities.bulk.post>[0]
            options?: Parameters<typeof client.api.admin.users.identities.bulk.post>[1]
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
    const mutationDefaults = getPostApiAdminUsersIdentitiesBulkMutationOptions<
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

export function getApiVideosQueryKey(options?: Parameters<typeof client.api.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/videos', keyArgs] as const
}

export function getApiVideosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.videos.get>>['error'], null>,
>(options?: Parameters<typeof client.api.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVideosQueryKey>
  >({
    queryKey: getApiVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiVideos<
  TData = Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.videos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.videos.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVideosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
