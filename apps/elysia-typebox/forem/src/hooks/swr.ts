import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiAgentSessionsKey() {
  return ['api', '/api/agent_sessions'] as const
}

export function useGetApiAgentSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.agent_sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.agent_sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.agent_sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAgentSessionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.agent_sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.agent_sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAgentSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.agent_sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.agent_sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.agent_sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAgentSessionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.agent_sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.agent_sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAgentSessionsKey() {
  return ['api', '/api/agent_sessions', 'POST'] as const
}

export function usePostApiAgentSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.agent_sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.agent_sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.agent_sessions.post>[0]
      options?: Parameters<typeof client.api.agent_sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAgentSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.agent_sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.agent_sessions.post>[0]
        options?: Parameters<typeof client.api.agent_sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.agent_sessions.post>[0]
            options?: Parameters<typeof client.api.agent_sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.agent_sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAgentSessionsIdKey(
  params: Parameters<typeof client.api.agent_sessions>[0],
) {
  return ['api', '/api/agent_sessions/{id}', params] as const
}

export function useGetApiAgentSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.agent_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAgentSessionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.agent_sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAgentSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.agent_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAgentSessionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.agent_sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAgentSessionsPresignKey() {
  return ['api', '/api/agent_sessions/presign', 'POST'] as const
}

export function usePostApiAgentSessionsPresign<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.agent_sessions.presign.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.agent_sessions.presign.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.agent_sessions.presign.post>[0]
      options?: Parameters<typeof client.api.agent_sessions.presign.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAgentSessionsPresignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.agent_sessions.presign.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.agent_sessions.presign.post>[0]
        options?: Parameters<typeof client.api.agent_sessions.presign.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.agent_sessions.presign.post>[0]
            options?: Parameters<typeof client.api.agent_sessions.presign.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.agent_sessions.presign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAgentSessionsIdRawUrlKey(
  params: Parameters<typeof client.api.agent_sessions>[0],
) {
  return ['api', '/api/agent_sessions/{id}/raw_url', params] as const
}

export function useGetApiAgentSessionsIdRawUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAgentSessionsIdRawUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.agent_sessions(params).raw_url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAgentSessionsIdRawUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAgentSessionsIdRawUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.agent_sessions>['raw_url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.agent_sessions(params).raw_url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAnalyticsTotalsKey(
  options?: Parameters<typeof client.api.analytics.totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/totals', keyArgs] as const
}

export function useGetApiAnalyticsTotals<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.totals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.analytics.totals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.totals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsTotalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.analytics.totals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.totals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAnalyticsTotals<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.totals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.analytics.totals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.totals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsTotalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.analytics.totals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.totals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAnalyticsHistoricalKey(
  options: Parameters<typeof client.api.analytics.historical.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/historical', keyArgs] as const
}

export function useGetApiAnalyticsHistorical<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.historical.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.historical.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.analytics.historical.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsHistoricalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.historical.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.historical.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAnalyticsHistorical<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.historical.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.historical.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.analytics.historical.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsHistoricalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.historical.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.historical.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAnalyticsPastDayKey(
  options?: Parameters<typeof client.api.analytics.past_day.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/past_day', keyArgs] as const
}

export function useGetApiAnalyticsPastDay<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.past_day.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.analytics.past_day.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.past_day.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsPastDayKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.past_day.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.past_day.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAnalyticsPastDay<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.past_day.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.analytics.past_day.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.past_day.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsPastDayKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.past_day.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.past_day.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAnalyticsReferrersKey(
  options?: Parameters<typeof client.api.analytics.referrers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/referrers', keyArgs] as const
}

export function useGetApiAnalyticsReferrers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.referrers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.referrers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.referrers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsReferrersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.referrers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.referrers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAnalyticsReferrers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.referrers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.referrers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.referrers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsReferrersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.referrers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.referrers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAnalyticsTopContributorsKey(
  options?: Parameters<typeof client.api.analytics.top_contributors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/top_contributors', keyArgs] as const
}

export function useGetApiAnalyticsTopContributors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.top_contributors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsTopContributorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.top_contributors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAnalyticsTopContributors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.top_contributors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsTopContributorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.top_contributors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.top_contributors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAnalyticsFollowerEngagementKey(
  options?: Parameters<typeof client.api.analytics.follower_engagement.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/follower_engagement', keyArgs] as const
}

export function useGetApiAnalyticsFollowerEngagement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.follower_engagement.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsFollowerEngagementKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.follower_engagement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAnalyticsFollowerEngagement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.follower_engagement.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsFollowerEngagementKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.follower_engagement.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.follower_engagement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAnalyticsDashboardKey(
  options?: Parameters<typeof client.api.analytics.dashboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/dashboard', keyArgs] as const
}

export function useGetApiAnalyticsDashboard<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.dashboard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsDashboardKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.dashboard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAnalyticsDashboard<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.dashboard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsDashboardKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.dashboard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.dashboard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAnalyticsHeatmapKey(
  options?: Parameters<typeof client.api.analytics.heatmap.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analytics/heatmap', keyArgs] as const
}

export function useGetApiAnalyticsHeatmap<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.heatmap.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsHeatmapKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.heatmap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAnalyticsHeatmap<
  TError = Exclude<Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.analytics.heatmap.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAnalyticsHeatmapKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.analytics.heatmap.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.analytics.heatmap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiArticlesKey(options?: Parameters<typeof client.api.articles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles', keyArgs] as const
}

export function useGetApiArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiArticlesKey() {
  return ['api', '/api/articles', 'POST'] as const
}

export function usePostApiArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.articles.post>[0]
      options?: Parameters<typeof client.api.articles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiArticlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.articles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.articles.post>[0]
        options?: Parameters<typeof client.api.articles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.articles.post>[0]
            options?: Parameters<typeof client.api.articles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.articles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiArticlesSearchKey(
  options?: Parameters<typeof client.api.articles.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/search', keyArgs] as const
}

export function useGetApiArticlesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.articles.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.articles.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiArticlesLatestKey(
  options?: Parameters<typeof client.api.articles.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/latest', keyArgs] as const
}

export function useGetApiArticlesLatest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.latest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.latest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.latest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesLatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.articles.latest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesLatest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.latest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.latest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.latest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesLatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.articles.latest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiArticlesIdKey(params: Parameters<typeof client.api.articles>[0]) {
  return ['api', '/api/articles/{id}', params] as const
}

export function useGetApiArticlesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiArticlesIdKey() {
  return ['api', '/api/articles/{id}', 'PUT'] as const
}

export function usePutApiArticlesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.articles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.articles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiArticlesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.articles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.articles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.articles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.articles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.articles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiArticlesUsernameSlugKey(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
) {
  return ['api', '/api/articles/{username}/{slug}', params, params2] as const
}

export function useGetApiArticlesUsernameSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.articles>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesUsernameSlugKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesUsernameSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.articles>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesUsernameSlugKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiArticlesMeKey(options?: Parameters<typeof client.api.articles.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me', keyArgs] as const
}

export function useGetApiArticlesMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiArticlesMePublishedKey(
  options?: Parameters<typeof client.api.articles.me.published.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/published', keyArgs] as const
}

export function useGetApiArticlesMePublished<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.published.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.me.published.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesMePublishedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.me.published.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesMePublished<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.published.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.me.published.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesMePublishedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.me.published.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiArticlesMeUnpublishedKey(
  options?: Parameters<typeof client.api.articles.me.unpublished.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/unpublished', keyArgs] as const
}

export function useGetApiArticlesMeUnpublished<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.me.unpublished.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesMeUnpublishedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.me.unpublished.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesMeUnpublished<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.me.unpublished.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesMeUnpublishedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.me.unpublished.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiArticlesMeAllKey(
  options?: Parameters<typeof client.api.articles.me.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/all', keyArgs] as const
}

export function useGetApiArticlesMeAll<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.me.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.me.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesMeAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.articles.me.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.me.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesMeAll<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.me.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.articles.me.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesMeAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.articles.me.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.me.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiArticlesIdUnpublishKey() {
  return ['api', '/api/articles/{id}/unpublish', 'PUT'] as const
}

export function usePutApiArticlesIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiArticlesIdUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .articles(params)
          .unpublish.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiArticlesSemanticSearchKey(
  options: Parameters<typeof client.api.articles.semantic_search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/semantic_search', keyArgs] as const
}

export function useGetApiArticlesSemanticSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.articles.semantic_search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesSemanticSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.semantic_search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiArticlesSemanticSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.articles.semantic_search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiArticlesSemanticSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.articles.semantic_search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.articles.semantic_search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiArticlesPreviewKey() {
  return ['api', '/api/articles/preview', 'POST'] as const
}

export function usePostApiArticlesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.articles.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.articles.preview.post>[0]
      options?: Parameters<typeof client.api.articles.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiArticlesPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.articles.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.articles.preview.post>[0]
        options?: Parameters<typeof client.api.articles.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.articles.preview.post>[0]
            options?: Parameters<typeof client.api.articles.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.articles.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSegmentsKey(options?: Parameters<typeof client.api.segments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/segments', keyArgs] as const
}

export function useGetApiSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSegmentsKey() {
  return ['api', '/api/segments', 'POST'] as const
}

export function usePostApiSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.segments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.segments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.segments.post>[0]
      options?: Parameters<typeof client.api.segments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.segments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.segments.post>[0]
        options?: Parameters<typeof client.api.segments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.segments.post>[0]
            options?: Parameters<typeof client.api.segments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.segments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSegmentsIdKey(params: Parameters<typeof client.api.segments>[0]) {
  return ['api', '/api/segments/{id}', params] as const
}

export function useGetApiSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSegmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSegmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiSegmentsIdKey() {
  return ['api', '/api/segments/{id}', 'DELETE'] as const
}

export function useDeleteApiSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.segments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSegmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.segments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.segments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.segments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSegmentsIdUsersKey(
  params: Parameters<typeof client.api.segments>[0],
  options?: Parameters<ReturnType<typeof client.api.segments>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/segments/{id}/users', params, keyArgs] as const
}

export function useGetApiSegmentsIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.segments>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSegmentsIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.segments(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSegmentsIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.segments>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSegmentsIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.segments(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiSegmentsIdAddUsersKey() {
  return ['api', '/api/segments/{id}/add_users', 'PUT'] as const
}

export function usePutApiSegmentsIdAddUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['add_users']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['add_users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiSegmentsIdAddUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['add_users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.segments>['add_users']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .segments(params)
          .add_users.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiSegmentsIdRemoveUsersKey() {
  return ['api', '/api/segments/{id}/remove_users', 'PUT'] as const
}

export function usePutApiSegmentsIdRemoveUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.segments>['remove_users']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['remove_users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiSegmentsIdRemoveUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.segments>['remove_users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.segments>['remove_users']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .segments(params)
          .remove_users.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBadgeAchievementsKey(
  options?: Parameters<typeof client.api.badge_achievements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/badge_achievements', keyArgs] as const
}

export function useGetApiBadgeAchievements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badge_achievements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.badge_achievements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.badge_achievements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBadgeAchievementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.badge_achievements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.badge_achievements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBadgeAchievements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badge_achievements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.badge_achievements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.badge_achievements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBadgeAchievementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.badge_achievements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.badge_achievements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiBadgeAchievementsKey() {
  return ['api', '/api/badge_achievements', 'POST'] as const
}

export function usePostApiBadgeAchievements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badge_achievements.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.badge_achievements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.badge_achievements.post>[0]
      options?: Parameters<typeof client.api.badge_achievements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBadgeAchievementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.badge_achievements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.badge_achievements.post>[0]
        options?: Parameters<typeof client.api.badge_achievements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.badge_achievements.post>[0]
            options?: Parameters<typeof client.api.badge_achievements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.badge_achievements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBadgeAchievementsIdKey(
  params: Parameters<typeof client.api.badge_achievements>[0],
) {
  return ['api', '/api/badge_achievements/{id}', params] as const
}

export function useGetApiBadgeAchievementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.badge_achievements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.badge_achievements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBadgeAchievementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.badge_achievements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBadgeAchievementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.badge_achievements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.badge_achievements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBadgeAchievementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.badge_achievements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiBadgeAchievementsIdKey() {
  return ['api', '/api/badge_achievements/{id}', 'DELETE'] as const
}

export function useDeleteApiBadgeAchievementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.badge_achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBadgeAchievementsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badge_achievements>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.badge_achievements>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .badge_achievements(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBadgesKey(options?: Parameters<typeof client.api.badges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/badges', keyArgs] as const
}

export function useGetApiBadges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.badges.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.badges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBadgesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.badges.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.badges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBadges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.badges.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.badges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBadgesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.badges.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.badges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiBadgesKey() {
  return ['api', '/api/badges', 'POST'] as const
}

export function usePostApiBadges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.badges.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.badges.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.badges.post>[0]
      options?: Parameters<typeof client.api.badges.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBadgesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.badges.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.badges.post>[0]
        options?: Parameters<typeof client.api.badges.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.badges.post>[0]
            options?: Parameters<typeof client.api.badges.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.badges.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBadgesIdKey(params: Parameters<typeof client.api.badges>[0]) {
  return ['api', '/api/badges/{id}', params] as const
}

export function useGetApiBadgesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.badges>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.badges>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiBadgesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.badges(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBadgesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.badges>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.badges>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiBadgesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badges>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.badges(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiBadgesIdKey() {
  return ['api', '/api/badges/{id}', 'DELETE'] as const
}

export function useDeleteApiBadgesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badges>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.badges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badges>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.badges>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.badges>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBadgesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badges>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.badges>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.badges>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.badges>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.badges>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.badges(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiBadgesIdKey() {
  return ['api', '/api/badges/{id}', 'PATCH'] as const
}

export function usePatchApiBadgesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.badges>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.badges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badges>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.badges>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.badges>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiBadgesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.badges>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.badges>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.badges>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.badges>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.badges>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.badges(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBillboardCampaignsKey() {
  return ['api', '/api/billboard_campaigns'] as const
}

export function useGetApiBillboardCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.billboard_campaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBillboardCampaignsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.billboard_campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBillboardCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.billboard_campaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBillboardCampaignsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.billboard_campaigns.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.billboard_campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiBillboardCampaignsKey() {
  return ['api', '/api/billboard_campaigns', 'POST'] as const
}

export function usePostApiBillboardCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboard_campaigns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.billboard_campaigns.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.billboard_campaigns.post>[0]
      options?: Parameters<typeof client.api.billboard_campaigns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBillboardCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.billboard_campaigns.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.billboard_campaigns.post>[0]
        options?: Parameters<typeof client.api.billboard_campaigns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.billboard_campaigns.post>[0]
            options?: Parameters<typeof client.api.billboard_campaigns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.billboard_campaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBillboardCampaignsIdKey(
  params: Parameters<typeof client.api.billboard_campaigns>[0],
) {
  return ['api', '/api/billboard_campaigns/{id}', params] as const
}

export function useGetApiBillboardCampaignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboard_campaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBillboardCampaignsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.billboard_campaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBillboardCampaignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboard_campaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBillboardCampaignsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.billboard_campaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiBillboardCampaignsIdKey() {
  return ['api', '/api/billboard_campaigns/{id}', 'PUT'] as const
}

export function usePutApiBillboardCampaignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboard_campaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBillboardCampaignsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboard_campaigns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.billboard_campaigns>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .billboard_campaigns(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBillboardsKey() {
  return ['api', '/api/billboards'] as const
}

export function useGetApiBillboards<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.billboards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.billboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiBillboardsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.billboards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.billboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBillboards<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.billboards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.billboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiBillboardsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.billboards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.billboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiBillboardsKey() {
  return ['api', '/api/billboards', 'POST'] as const
}

export function usePostApiBillboards<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.billboards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.billboards.post>[0]
      options?: Parameters<typeof client.api.billboards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBillboardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.billboards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.billboards.post>[0]
        options?: Parameters<typeof client.api.billboards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.billboards.post>[0]
            options?: Parameters<typeof client.api.billboards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.billboards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBillboardsIdKey(params: Parameters<typeof client.api.billboards>[0]) {
  return ['api', '/api/billboards/{id}', params] as const
}

export function useGetApiBillboardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.billboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBillboardsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.billboards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBillboardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.billboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBillboardsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.billboards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiBillboardsIdKey() {
  return ['api', '/api/billboards/{id}', 'PUT'] as const
}

export function usePutApiBillboardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboards>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.billboards>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.billboards>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBillboardsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboards>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.billboards>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.billboards>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.billboards>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.billboards>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.billboards(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiBillboardsIdUnpublishKey() {
  return ['api', '/api/billboards/{id}/unpublish', 'PUT'] as const
}

export function usePutApiBillboardsIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billboards>['unpublish']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboards>['unpublish']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBillboardsIdUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.billboards>['unpublish']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.billboards>['unpublish']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .billboards(params)
          .unpublish.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiBillboardsPreviewKey() {
  return ['api', '/api/billboards/preview', 'POST'] as const
}

export function usePostApiBillboardsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.billboards.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.billboards.preview.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.billboards.preview.post>[0]
      options?: Parameters<typeof client.api.billboards.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBillboardsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.billboards.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.billboards.preview.post>[0]
        options?: Parameters<typeof client.api.billboards.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.billboards.preview.post>[0]
            options?: Parameters<typeof client.api.billboards.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.billboards.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCommentsKey(options?: Parameters<typeof client.api.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comments', keyArgs] as const
}

export function useGetApiComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCommentsIdKey(params: Parameters<typeof client.api.comments>[0]) {
  return ['api', '/api/comments/{id}', params] as const
}

export function useGetApiCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCommentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCommentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCommentsPreviewKey() {
  return ['api', '/api/comments/preview', 'POST'] as const
}

export function usePostApiCommentsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.comments.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.comments.preview.post>[0]
      options?: Parameters<typeof client.api.comments.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCommentsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.comments.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.comments.preview.post>[0]
        options?: Parameters<typeof client.api.comments.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.comments.preview.post>[0]
            options?: Parameters<typeof client.api.comments.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.comments.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConceptsKey(options?: Parameters<typeof client.api.concepts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/concepts', keyArgs] as const
}

export function useGetApiConcepts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.concepts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.concepts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.concepts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConceptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.concepts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.concepts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConcepts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.concepts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.concepts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.concepts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConceptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.concepts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.concepts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiConceptsIdKey(
  params: Parameters<typeof client.api.concepts>[0],
  options?: Parameters<ReturnType<typeof client.api.concepts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/concepts/{id}', params, keyArgs] as const
}

export function useGetApiConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.concepts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.concepts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConceptsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.concepts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.concepts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.concepts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConceptsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.concepts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiConceptsIdKey() {
  return ['api', '/api/concepts/{id}', 'PATCH'] as const
}

export function usePatchApiConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.concepts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.concepts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.concepts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiConceptsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.concepts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.concepts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.concepts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.concepts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.concepts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConceptsIdArticlesKey(
  params: Parameters<typeof client.api.concepts>[0],
  options?: Parameters<ReturnType<typeof client.api.concepts>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/concepts/{id}/articles', params, keyArgs] as const
}

export function useGetApiConceptsIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.concepts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.concepts>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConceptsIdArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.concepts(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConceptsIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.concepts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.concepts>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConceptsIdArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.concepts>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.concepts(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminConceptsKey(
  options?: Parameters<typeof client.api.admin.concepts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/concepts', keyArgs] as const
}

export function useGetApiAdminConcepts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.concepts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.concepts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.concepts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminConceptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.concepts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.concepts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminConcepts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.concepts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.concepts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.concepts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminConceptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.concepts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.concepts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminConceptsKey() {
  return ['api', '/api/admin/concepts', 'POST'] as const
}

export function usePostApiAdminConcepts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.concepts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.concepts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.concepts.post>[0]
      options?: Parameters<typeof client.api.admin.concepts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminConceptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.admin.concepts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.concepts.post>[0]
        options?: Parameters<typeof client.api.admin.concepts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.concepts.post>[0]
            options?: Parameters<typeof client.api.admin.concepts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.concepts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminConceptsIdKey(
  params: Parameters<typeof client.api.admin.concepts>[0],
) {
  return ['api', '/api/admin/concepts/{id}', params] as const
}

export function useGetApiAdminConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.concepts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.concepts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminConceptsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.concepts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.concepts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.concepts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminConceptsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.concepts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiAdminConceptsIdKey() {
  return ['api', '/api/admin/concepts/{id}', 'DELETE'] as const
}

export function useDeleteApiAdminConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.concepts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminConceptsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.concepts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .concepts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiAdminConceptsIdKey() {
  return ['api', '/api/admin/concepts/{id}', 'PATCH'] as const
}

export function usePatchApiAdminConceptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.concepts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiAdminConceptsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.concepts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.concepts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.concepts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminConceptsIdTriggerLookbackKey() {
  return ['api', '/api/admin/concepts/{id}/trigger_lookback', 'POST'] as const
}

export function usePostApiAdminConceptsIdTriggerLookback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.concepts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminConceptsIdTriggerLookbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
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
              ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.concepts>['trigger_lookback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .concepts(params)
          .trigger_lookback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConceptsSearchKey(
  options: Parameters<typeof client.api.concepts.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/concepts/search', keyArgs] as const
}

export function useGetApiConceptsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.concepts.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.concepts.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.concepts.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConceptsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.concepts.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.concepts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConceptsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.concepts.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.concepts.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.concepts.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConceptsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.concepts.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.concepts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiEventsKey(options?: Parameters<typeof client.api.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/events', keyArgs] as const
}

export function useGetApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiEventsKey() {
  return ['api', '/api/events', 'POST'] as const
}

export function usePostApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.events.post>[0]
      options?: Parameters<typeof client.api.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.events.post>[0]
        options?: Parameters<typeof client.api.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.events.post>[0]
            options?: Parameters<typeof client.api.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEventsIdKey(params: Parameters<typeof client.api.events>[0]) {
  return ['api', '/api/events/{id}', params] as const
}

export function useGetApiEventsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEventsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEventsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEventsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiEventsIdKey() {
  return ['api', '/api/events/{id}', 'DELETE'] as const
}

export function useDeleteApiEventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.events>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.events>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiEventsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.events>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.events>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.events>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.events>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.events(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiEventsIdKey() {
  return ['api', '/api/events/{id}', 'PATCH'] as const
}

export function usePatchApiEventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.events>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.events>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiEventsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.events>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.events>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.events>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.events>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.events(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEventsEventIdMembershipsKey(
  params: Parameters<typeof client.api.events>[0],
) {
  return ['api', '/api/events/{event_id}/memberships', params] as const
}

export function useGetApiEventsEventIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.events>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEventsEventIdMembershipsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEventsEventIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.events>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEventsEventIdMembershipsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiEventsEventIdMembershipsKey() {
  return ['api', '/api/events/{event_id}/memberships', 'POST'] as const
}

export function usePostApiEventsEventIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEventsEventIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.events>['memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .events(params)
          .memberships.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiEventsEventIdMembershipsIdKey() {
  return ['api', '/api/events/{event_id}/memberships/{id}', 'DELETE'] as const
}

export function useDeleteApiEventsEventIdMembershipsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.events>[0],
  params2: Parameters<ReturnType<typeof client.api.events>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiEventsEventIdMembershipsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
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
              ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.events>['memberships']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .events(params)
          .memberships(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiEventsEventIdMembershipsIdKey() {
  return ['api', '/api/events/{event_id}/memberships/{id}', 'PATCH'] as const
}

export function usePatchApiEventsEventIdMembershipsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.events>[0],
  params2: Parameters<ReturnType<typeof client.api.events>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiEventsEventIdMembershipsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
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
              ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.events>['memberships']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .events(params)
          .memberships(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiFeedbackMessagesIdKey() {
  return ['api', '/api/feedback_messages/{id}', 'PATCH'] as const
}

export function usePatchApiFeedbackMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.feedback_messages>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.feedback_messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.feedback_messages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiFeedbackMessagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.feedback_messages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.feedback_messages>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .feedback_messages(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFollowsTagsKey() {
  return ['api', '/api/follows/tags'] as const
}

export function useGetApiFollowsTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.follows.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFollowsTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.follows.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFollowsTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.follows.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFollowsTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.follows.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFollowersUsersKey(
  options?: Parameters<typeof client.api.followers.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/followers/users', keyArgs] as const
}

export function useGetApiFollowersUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.followers.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.followers.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.followers.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFollowersUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.followers.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.followers.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFollowersUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.followers.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.followers.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.followers.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFollowersUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.followers.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.followers.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFollowsKey() {
  return ['api', '/api/follows', 'POST'] as const
}

export function usePostApiFollows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.follows.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.follows.post>[0]
      options?: Parameters<typeof client.api.follows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFollowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.follows.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.follows.post>[0]
        options?: Parameters<typeof client.api.follows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.follows.post>[0]
            options?: Parameters<typeof client.api.follows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.follows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiHealthChecksAppKey() {
  return ['api', '/api/health_checks/app'] as const
}

export function useGetApiHealthChecksApp<
  TError = Exclude<Awaited<ReturnType<typeof client.api.health_checks.app.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.health_checks.app.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.health_checks.app.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthChecksAppKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.health_checks.app.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.health_checks.app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthChecksApp<
  TError = Exclude<Awaited<ReturnType<typeof client.api.health_checks.app.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.health_checks.app.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.health_checks.app.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthChecksAppKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.health_checks.app.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.health_checks.app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiHealthChecksDatabaseKey() {
  return ['api', '/api/health_checks/database'] as const
}

export function useGetApiHealthChecksDatabase<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health_checks.database.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.health_checks.database.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.health_checks.database.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthChecksDatabaseKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.health_checks.database.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.health_checks.database.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthChecksDatabase<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.health_checks.database.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.health_checks.database.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.health_checks.database.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthChecksDatabaseKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.health_checks.database.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.health_checks.database.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiHealthChecksCacheKey() {
  return ['api', '/api/health_checks/cache'] as const
}

export function useGetApiHealthChecksCache<
  TError = Exclude<Awaited<ReturnType<typeof client.api.health_checks.cache.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.health_checks.cache.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.health_checks.cache.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthChecksCacheKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.health_checks.cache.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.health_checks.cache.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthChecksCache<
  TError = Exclude<Awaited<ReturnType<typeof client.api.health_checks.cache.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.health_checks.cache.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.health_checks.cache.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthChecksCacheKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.health_checks.cache.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.health_checks.cache.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiImagesKey() {
  return ['api', '/api/images', 'POST'] as const
}

export function usePostApiImages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.images.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.images.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.images.post>[0]
      options?: Parameters<typeof client.api.images.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.images.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.images.post>[0]
        options?: Parameters<typeof client.api.images.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.images.post>[0]
            options?: Parameters<typeof client.api.images.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.images.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiImagesGenerateKey() {
  return ['api', '/api/images/generate', 'POST'] as const
}

export function usePostApiImagesGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.images.generate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.images.generate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.images.generate.post>[0]
      options?: Parameters<typeof client.api.images.generate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiImagesGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.images.generate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.images.generate.post>[0]
        options?: Parameters<typeof client.api.images.generate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.images.generate.post>[0]
            options?: Parameters<typeof client.api.images.generate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.images.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInstanceKey() {
  return ['api', '/api/instance'] as const
}

export function useGetApiInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiInstanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiInstanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1OpenapiJsonKey() {
  return ['api', '/api/v1/openapi.json'] as const
}

export function useGetApiV1OpenapiJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1OpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OpenapiJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1OpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOrganizationsOrganizationIdArticleAnalyticsKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['article_analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{organization_id}/article_analytics', params, keyArgs] as const
}

export function useGetApiOrganizationsOrganizationIdArticleAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['article_analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdArticleAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .organizations(params)
          .article_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrganizationsOrganizationIdArticleAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['article_analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdArticleAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.organizations>['article_analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .organizations(params)
          .article_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOrganizationsOrganizationIdArticleReactionsKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['article_reactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{organization_id}/article_reactions', params, keyArgs] as const
}

export function useGetApiOrganizationsOrganizationIdArticleReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['article_reactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdArticleReactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .organizations(params)
          .article_reactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrganizationsOrganizationIdArticleReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['article_reactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdArticleReactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.organizations>['article_reactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .organizations(params)
          .article_reactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOrganizationsUsernameKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{username}', params] as const
}

export function useGetApiOrganizationsUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrganizationsUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOrganizationsOrganizationIdOrUsernameUsersKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{organization_id_or_username}/users', params, keyArgs] as const
}

export function useGetApiOrganizationsOrganizationIdOrUsernameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdOrUsernameUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrganizationsOrganizationIdOrUsernameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdOrUsernameUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOrganizationsOrganizationIdOrUsernameListingsKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{organization_id_or_username}/listings', params] as const
}

export function useGetApiOrganizationsOrganizationIdOrUsernameListings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['listings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdOrUsernameListingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrganizationsOrganizationIdOrUsernameListings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['listings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdOrUsernameListingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['listings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOrganizationsOrganizationIdOrUsernameArticlesKey(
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

export function useGetApiOrganizationsOrganizationIdOrUsernameArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdOrUsernameArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrganizationsOrganizationIdOrUsernameArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsOrganizationIdOrUsernameArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOrganizationsKey(
  options?: Parameters<typeof client.api.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations', keyArgs] as const
}

export function useGetApiOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrganizationsKey() {
  return ['api', '/api/organizations', 'POST'] as const
}

export function usePostApiOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.organizations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.organizations.post>[0]
      options?: Parameters<typeof client.api.organizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.organizations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.organizations.post>[0]
        options?: Parameters<typeof client.api.organizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.organizations.post>[0]
            options?: Parameters<typeof client.api.organizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.organizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOrganizationsIdKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{id}', params] as const
}

export function useGetApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrganizationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiOrganizationsIdKey() {
  return ['api', '/api/organizations/{id}', 'PUT'] as const
}

export function usePutApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.organizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.organizations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiOrganizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.organizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.organizations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.organizations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.organizations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.organizations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiOrganizationsIdKey() {
  return ['api', '/api/organizations/{id}', 'DELETE'] as const
}

export function useDeleteApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiOrganizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.organizations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPagesKey(options?: Parameters<typeof client.api.pages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pages', keyArgs] as const
}

export function useGetApiPages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.pages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.pages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPagesKey() {
  return ['api', '/api/pages', 'POST'] as const
}

export function usePostApiPages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pages.post>[0]
      options?: Parameters<typeof client.api.pages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.pages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pages.post>[0]
        options?: Parameters<typeof client.api.pages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pages.post>[0]
            options?: Parameters<typeof client.api.pages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPagesIdKey(params: Parameters<typeof client.api.pages>[0]) {
  return ['api', '/api/pages/{id}', params] as const
}

export function useGetApiPagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPagesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPagesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPagesIdKey() {
  return ['api', '/api/pages/{id}', 'PUT'] as const
}

export function usePutApiPagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.pages>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.pages>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.pages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.pages>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pages(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPagesIdKey() {
  return ['api', '/api/pages/{id}', 'DELETE'] as const
}

export function useDeleteApiPagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.pages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.pages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.pages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.pages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.pages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.pages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pages(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPagesPreviewKey() {
  return ['api', '/api/pages/preview', 'POST'] as const
}

export function usePostApiPagesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pages.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pages.preview.post>[0]
      options?: Parameters<typeof client.api.pages.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPagesPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.pages.preview.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pages.preview.post>[0]
        options?: Parameters<typeof client.api.pages.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pages.preview.post>[0]
            options?: Parameters<typeof client.api.pages.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pages.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPodcastEpisodesKey(
  options?: Parameters<typeof client.api.podcast_episodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcast_episodes', keyArgs] as const
}

export function useGetApiPodcastEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.podcast_episodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastEpisodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.podcast_episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPodcastEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.podcast_episodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastEpisodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.podcast_episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProfileImagesUsernameKey(
  params: Parameters<typeof client.api.profile_images>[0],
) {
  return ['api', '/api/profile_images/{username}', params] as const
}

export function useGetApiProfileImagesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.profile_images>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.profile_images>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProfileImagesUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.profile_images(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProfileImagesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.profile_images>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.profile_images>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProfileImagesUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.profile_images(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiReactionsToggleKey() {
  return ['api', '/api/reactions/toggle', 'POST'] as const
}

export function usePostApiReactionsToggle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.toggle.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactions.toggle.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.reactions.toggle.post>[0]
      options: Parameters<typeof client.api.reactions.toggle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiReactionsToggleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.reactions.toggle.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.reactions.toggle.post>[0]
        options: Parameters<typeof client.api.reactions.toggle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.reactions.toggle.post>[0]
            options: Parameters<typeof client.api.reactions.toggle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.reactions.toggle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiReactionsKey() {
  return ['api', '/api/reactions', 'POST'] as const
}

export function usePostApiReactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.reactions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.reactions.post>[0]
      options: Parameters<typeof client.api.reactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiReactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.reactions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.reactions.post>[0]
        options: Parameters<typeof client.api.reactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.reactions.post>[0]
            options: Parameters<typeof client.api.reactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.reactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiReadinglistKey(
  options?: Parameters<typeof client.api.readinglist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/readinglist', keyArgs] as const
}

export function useGetApiReadinglist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.readinglist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.readinglist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReadinglistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.readinglist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReadinglist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.readinglist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.readinglist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReadinglistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.readinglist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRecommendedArticlesListsKey(
  options?: Parameters<typeof client.api.recommended_articles_lists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/recommended_articles_lists', keyArgs] as const
}

export function useGetApiRecommendedArticlesLists<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.recommended_articles_lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRecommendedArticlesListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.recommended_articles_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRecommendedArticlesLists<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.recommended_articles_lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRecommendedArticlesListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.recommended_articles_lists.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.recommended_articles_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRecommendedArticlesListsKey() {
  return ['api', '/api/recommended_articles_lists', 'POST'] as const
}

export function usePostApiRecommendedArticlesLists<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.recommended_articles_lists.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.recommended_articles_lists.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.recommended_articles_lists.post>[0]
      options?: Parameters<typeof client.api.recommended_articles_lists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRecommendedArticlesListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.recommended_articles_lists.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.recommended_articles_lists.post>[0]
        options?: Parameters<typeof client.api.recommended_articles_lists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.recommended_articles_lists.post>[0]
            options?: Parameters<typeof client.api.recommended_articles_lists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.recommended_articles_lists.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRecommendedArticlesListsIdKey(
  params: Parameters<typeof client.api.recommended_articles_lists>[0],
) {
  return ['api', '/api/recommended_articles_lists/{id}', params] as const
}

export function useGetApiRecommendedArticlesListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.recommended_articles_lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRecommendedArticlesListsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .recommended_articles_lists(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRecommendedArticlesListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.recommended_articles_lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRecommendedArticlesListsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .recommended_articles_lists(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiRecommendedArticlesListsIdKey() {
  return ['api', '/api/recommended_articles_lists/{id}', 'PATCH'] as const
}

export function usePatchApiRecommendedArticlesListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.recommended_articles_lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiRecommendedArticlesListsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.recommended_articles_lists>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.recommended_articles_lists>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.recommended_articles_lists>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .recommended_articles_lists(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRelatedArticlesKey(
  options: Parameters<typeof client.api.related_articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/related_articles', keyArgs] as const
}

export function useGetApiRelatedArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.related_articles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.related_articles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.related_articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRelatedArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.related_articles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.related_articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRelatedArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.related_articles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.related_articles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.related_articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRelatedArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.related_articles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.related_articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminRequestRedirectsKey(
  options?: Parameters<typeof client.api.admin.request_redirects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/request_redirects', keyArgs] as const
}

export function useGetApiAdminRequestRedirects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.request_redirects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminRequestRedirectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.request_redirects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminRequestRedirects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.request_redirects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminRequestRedirectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.request_redirects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.request_redirects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminRequestRedirectsKey() {
  return ['api', '/api/admin/request_redirects', 'POST'] as const
}

export function usePostApiAdminRequestRedirects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.request_redirects.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.request_redirects.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.request_redirects.post>[0]
      options?: Parameters<typeof client.api.admin.request_redirects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminRequestRedirectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.request_redirects.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.request_redirects.post>[0]
        options?: Parameters<typeof client.api.admin.request_redirects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.request_redirects.post>[0]
            options?: Parameters<typeof client.api.admin.request_redirects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.request_redirects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminRequestRedirectsIdKey(
  params: Parameters<typeof client.api.admin.request_redirects>[0],
) {
  return ['api', '/api/admin/request_redirects/{id}', params] as const
}

export function useGetApiAdminRequestRedirectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.request_redirects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminRequestRedirectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.request_redirects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminRequestRedirectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.request_redirects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminRequestRedirectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.request_redirects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiAdminRequestRedirectsIdKey() {
  return ['api', '/api/admin/request_redirects/{id}', 'DELETE'] as const
}

export function useDeleteApiAdminRequestRedirectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.request_redirects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminRequestRedirectsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .request_redirects(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiAdminRequestRedirectsIdKey() {
  return ['api', '/api/admin/request_redirects/{id}', 'PATCH'] as const
}

export function usePatchApiAdminRequestRedirectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.request_redirects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiAdminRequestRedirectsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.request_redirects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.request_redirects>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .request_redirects(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSubforemsKey() {
  return ['api', '/api/subforems'] as const
}

export function useGetApiSubforems<
  TError = Exclude<Awaited<ReturnType<typeof client.api.subforems.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.subforems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.subforems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSubforemsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.subforems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.subforems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubforems<
  TError = Exclude<Awaited<ReturnType<typeof client.api.subforems.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.subforems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.subforems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSubforemsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.subforems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.subforems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiSurveysKey(options?: Parameters<typeof client.api.surveys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/surveys', keyArgs] as const
}

export function useGetApiSurveys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.surveys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.surveys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.surveys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSurveysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.surveys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.surveys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSurveys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.surveys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.surveys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.surveys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSurveysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.surveys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.surveys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSurveysKey() {
  return ['api', '/api/surveys', 'POST'] as const
}

export function usePostApiSurveys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.surveys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.surveys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.surveys.post>[0]
      options?: Parameters<typeof client.api.surveys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSurveysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.surveys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.surveys.post>[0]
        options?: Parameters<typeof client.api.surveys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.surveys.post>[0]
            options?: Parameters<typeof client.api.surveys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.surveys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSurveysIdOrSlugKey(params: Parameters<typeof client.api.surveys>[0]) {
  return ['api', '/api/surveys/{id_or_slug}', params] as const
}

export function useGetApiSurveysIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.surveys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSurveysIdOrSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.surveys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSurveysIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.surveys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSurveysIdOrSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.surveys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiSurveysIdOrSlugKey() {
  return ['api', '/api/surveys/{id_or_slug}', 'DELETE'] as const
}

export function useDeleteApiSurveysIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSurveysIdOrSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.surveys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.surveys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiSurveysIdOrSlugKey() {
  return ['api', '/api/surveys/{id_or_slug}', 'PATCH'] as const
}

export function usePatchApiSurveysIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.surveys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.surveys>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiSurveysIdOrSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.surveys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.surveys>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.surveys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.surveys>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.surveys(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSurveysIdOrSlugPollVotesKey(
  params: Parameters<typeof client.api.surveys>[0],
  options?: Parameters<ReturnType<typeof client.api.surveys>['poll_votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/surveys/{id_or_slug}/poll_votes', params, keyArgs] as const
}

export function useGetApiSurveysIdOrSlugPollVotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.surveys>['poll_votes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSurveysIdOrSlugPollVotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.surveys(params).poll_votes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSurveysIdOrSlugPollVotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.surveys>['poll_votes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSurveysIdOrSlugPollVotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_votes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.surveys(params).poll_votes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiSurveysIdOrSlugPollTextResponsesKey(
  params: Parameters<typeof client.api.surveys>[0],
  options?: Parameters<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/surveys/{id_or_slug}/poll_text_responses', params, keyArgs] as const
}

export function useGetApiSurveysIdOrSlugPollTextResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSurveysIdOrSlugPollTextResponsesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .surveys(params)
          .poll_text_responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSurveysIdOrSlugPollTextResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.surveys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSurveysIdOrSlugPollTextResponsesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.surveys>['poll_text_responses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .surveys(params)
          .poll_text_responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTagsKey(options?: Parameters<typeof client.api.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags', keyArgs] as const
}

export function useGetApiTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTagsKey() {
  return ['api', '/api/tags', 'POST'] as const
}

export function usePostApiTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.tags.post>[0]
      options?: Parameters<typeof client.api.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.tags.post>[0]
        options?: Parameters<typeof client.api.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.tags.post>[0]
            options?: Parameters<typeof client.api.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTagsSupportedKey() {
  return ['api', '/api/tags/supported'] as const
}

export function useGetApiTagsSupported<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.supported.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tags.supported.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.tags.supported.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTagsSupportedKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.tags.supported.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.tags.supported.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTagsSupported<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.supported.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.tags.supported.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.tags.supported.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTagsSupportedKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.tags.supported.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.tags.supported.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTagsIdKey() {
  return ['api', '/api/tags/{id}', 'PUT'] as const
}

export function usePutApiTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tags>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.tags>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.tags>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.tags>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiTagsIdModeratorsKey() {
  return ['api', '/api/tags/{id}/moderators', 'POST'] as const
}

export function usePostApiTagsIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTagsIdModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.tags(params).moderators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTagsIdModeratorsKey() {
  return ['api', '/api/tags/{id}/moderators', 'DELETE'] as const
}

export function useDeleteApiTagsIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTagsIdModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.tags>['moderators']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.tags>['moderators']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .tags(params)
          .moderators.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTrendsKey(options?: Parameters<typeof client.api.trends.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/trends', keyArgs] as const
}

export function useGetApiTrends<
  TError = Exclude<Awaited<ReturnType<typeof client.api.trends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.trends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.trends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTrendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.trends.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.trends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTrends<
  TError = Exclude<Awaited<ReturnType<typeof client.api.trends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.trends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.trends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTrendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.trends.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.trends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTrendsIdOrSlugKey(params: Parameters<typeof client.api.trends>[0]) {
  return ['api', '/api/trends/{id_or_slug}', params] as const
}

export function useGetApiTrendsIdOrSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.trends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.trends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTrendsIdOrSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.trends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTrendsIdOrSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.trends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.trends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTrendsIdOrSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.trends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.trends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTrendsTrendIdOrSlugArticlesKey(
  params: Parameters<typeof client.api.trends>[0],
  options?: Parameters<ReturnType<typeof client.api.trends>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/trends/{trend_id_or_slug}/articles', params, keyArgs] as const
}

export function useGetApiTrendsTrendIdOrSlugArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.trends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.trends>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTrendsTrendIdOrSlugArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.trends(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTrendsTrendIdOrSlugArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.trends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.trends>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTrendsTrendIdOrSlugArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.trends>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.trends(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUsersIdSuspendKey() {
  return ['api', '/api/users/{id}/suspend', 'PUT'] as const
}

export function usePutApiUsersIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUsersIdSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.users(params).suspend.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiUsersIdLimitedKey() {
  return ['api', '/api/users/{id}/limited', 'PUT'] as const
}

export function usePutApiUsersIdLimited<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUsersIdLimitedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['limited']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.users(params).limited.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUsersIdLimitedKey() {
  return ['api', '/api/users/{id}/limited', 'DELETE'] as const
}

export function useDeleteApiUsersIdLimited<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUsersIdLimitedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['limited']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['limited']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.users(params).limited.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiUsersIdSpamKey() {
  return ['api', '/api/users/{id}/spam', 'PUT'] as const
}

export function usePutApiUsersIdSpam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUsersIdSpamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['spam']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.users(params).spam.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUsersIdSpamKey() {
  return ['api', '/api/users/{id}/spam', 'DELETE'] as const
}

export function useDeleteApiUsersIdSpam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUsersIdSpamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['spam']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['spam']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.users(params).spam.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiUsersIdTrustedKey() {
  return ['api', '/api/users/{id}/trusted', 'PUT'] as const
}

export function usePutApiUsersIdTrusted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUsersIdTrustedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['trusted']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.users(params).trusted.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUsersIdTrustedKey() {
  return ['api', '/api/users/{id}/trusted', 'DELETE'] as const
}

export function useDeleteApiUsersIdTrusted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUsersIdTrustedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['trusted']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['trusted']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.users(params).trusted.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiUsersIdBaseSubscriberKey() {
  return ['api', '/api/users/{id}/base_subscriber', 'PUT'] as const
}

export function usePutApiUsersIdBaseSubscriber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUsersIdBaseSubscriberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .users(params)
          .base_subscriber.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUsersIdBaseSubscriberKey() {
  return ['api', '/api/users/{id}/base_subscriber', 'DELETE'] as const
}

export function useDeleteApiUsersIdBaseSubscriber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUsersIdBaseSubscriberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['base_subscriber']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['base_subscriber']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.users>['base_subscriber']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .users(params)
          .base_subscriber.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUsersMeKey() {
  return ['api', '/api/users/me'] as const
}

export function useGetApiUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiUsersIdKey(params: Parameters<typeof client.api.users>[0]) {
  return ['api', '/api/users/{id}', params] as const
}

export function useGetApiUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiUsersSearchKey(
  options: Parameters<typeof client.api.users.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/search', keyArgs] as const
}

export function useGetApiUsersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.users.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.users.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUsersSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.users.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.users.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUsersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.users.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.users.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUsersSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.users.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.users.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUsersIdUnpublishKey() {
  return ['api', '/api/users/{id}/unpublish', 'PUT'] as const
}

export function usePutApiUsersIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUsersIdUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.users(params).unpublish.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUsersKey(options?: Parameters<typeof client.api.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/users', keyArgs] as const
}

export function useGetApiAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminUsersKey() {
  return ['api', '/api/admin/users', 'POST'] as const
}

export function usePostApiAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.users.post>[0]
      options?: Parameters<typeof client.api.admin.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.admin.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.users.post>[0]
        options?: Parameters<typeof client.api.admin.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.users.post>[0]
            options?: Parameters<typeof client.api.admin.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUsersIdKey(params: Parameters<typeof client.api.admin.users>[0]) {
  return ['api', '/api/admin/users/{id}', params] as const
}

export function useGetApiAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUsersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUsersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiAdminUsersIdKey() {
  return ['api', '/api/admin/users/{id}', 'PATCH'] as const
}

export function usePatchApiAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiAdminUsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminUsersIdEmailKey() {
  return ['api', '/api/admin/users/{id}/email', 'PUT'] as const
}

export function usePutApiAdminUsersIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['email']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminUsersIdEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['email']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .users(params)
          .email.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminUsersIdStatusKey() {
  return ['api', '/api/admin/users/{id}/status', 'PUT'] as const
}

export function usePutApiAdminUsersIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminUsersIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .users(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminUsersIdNotificationSettingsKey() {
  return ['api', '/api/admin/users/{id}/notification_settings', 'PUT'] as const
}

export function usePutApiAdminUsersIdNotificationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.users>['notification_settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.users>['notification_settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.admin.users>['notification_settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.users>['notification_settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminUsersIdNotificationSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.users>['notification_settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.admin.users>['notification_settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.users>['notification_settings']['put']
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
              ReturnType<typeof client.api.admin.users>['notification_settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.users>['notification_settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .users(params)
          .notification_settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminUsersIdMergeKey() {
  return ['api', '/api/admin/users/{id}/merge', 'POST'] as const
}

export function usePostApiAdminUsersIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['merge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUsersIdMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['merge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .users(params)
          .merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUsersUserIdNotesKey(
  params: Parameters<typeof client.api.admin.users>[0],
) {
  return ['api', '/api/admin/users/{user_id}/notes', params] as const
}

export function useGetApiAdminUsersUserIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUsersUserIdNotesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.users(params).notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUsersUserIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUsersUserIdNotesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.users(params).notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminUsersUserIdNotesKey() {
  return ['api', '/api/admin/users/{user_id}/notes', 'POST'] as const
}

export function usePostApiAdminUsersUserIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUsersUserIdNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['notes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['notes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .users(params)
          .notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUsersUserIdIdentitiesKey(
  params: Parameters<typeof client.api.admin.users>[0],
) {
  return ['api', '/api/admin/users/{user_id}/identities', params] as const
}

export function useGetApiAdminUsersUserIdIdentities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUsersUserIdIdentitiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.users(params).identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUsersUserIdIdentities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUsersUserIdIdentitiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.users(params).identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminUsersUserIdIdentitiesKey() {
  return ['api', '/api/admin/users/{user_id}/identities', 'POST'] as const
}

export function usePostApiAdminUsersUserIdIdentities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUsersUserIdIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.users>['identities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.users>['identities']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .users(params)
          .identities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminUsersUserIdIdentitiesIdKey() {
  return ['api', '/api/admin/users/{user_id}/identities/{id}', 'DELETE'] as const
}

export function useDeleteApiAdminUsersUserIdIdentitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.users>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.users>['identities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminUsersUserIdIdentitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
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
              ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.users>['identities']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .users(params)
          .identities(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminUsersIdentitiesBulkKey() {
  return ['api', '/api/admin/users/identities/bulk', 'POST'] as const
}

export function usePostApiAdminUsersIdentitiesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.users.identities.bulk.post>[0]
      options?: Parameters<typeof client.api.admin.users.identities.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUsersIdentitiesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.users.identities.bulk.post>[0]
        options?: Parameters<typeof client.api.admin.users.identities.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.users.identities.bulk.post>[0]
            options?: Parameters<typeof client.api.admin.users.identities.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.users.identities.bulk.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiVideosKey(options?: Parameters<typeof client.api.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/videos', keyArgs] as const
}

export function useGetApiVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.videos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.videos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
