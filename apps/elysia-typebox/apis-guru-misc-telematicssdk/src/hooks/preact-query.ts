import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getMobilesdkKey() {
  return ['mobilesdk'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getMobilesdkStageTrackGetTrackV1QueryKey(
  options?: Parameters<typeof client.mobilesdk.stage.track.get_track.v1.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mobilesdk', '/mobilesdk/stage/track/get_track/v1', keyArgs] as const
}

export function getMobilesdkStageTrackGetTrackV1QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mobilesdk.stage.track.get_track.v1.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMobilesdkStageTrackGetTrackV1QueryKey>
  >({
    queryKey: getMobilesdkStageTrackGetTrackV1QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mobilesdk.stage.track.get_track.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMobilesdkStageTrackGetTrackV1<
  TData = Extract<
    Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMobilesdkStageTrackGetTrackV1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mobilesdk.stage.track.get_track.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMobilesdkStageTrackGetTrackV1QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMobilesdkStageTrackGetTrackV1<
  TData = Extract<
    Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMobilesdkStageTrackGetTrackV1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mobilesdk.stage.track.get_track.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMobilesdkStageTrackGetTrackV1QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatisticsV1ScoringsConsolidatedQueryKey(
  options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Scorings/consolidated', keyArgs] as const
}

export function getStatisticsV1ScoringsConsolidatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsV1ScoringsConsolidatedQueryKey>
  >({
    queryKey: getStatisticsV1ScoringsConsolidatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.v1.Scorings.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsV1ScoringsConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1ScoringsConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatisticsV1ScoringsConsolidatedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatisticsV1ScoringsConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1ScoringsConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatisticsV1ScoringsConsolidatedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatisticsV1ScoringsConsolidatedDailyQueryKey(
  options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Scorings/consolidated/daily', keyArgs] as const
}

export function getStatisticsV1ScoringsConsolidatedDailyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.daily.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsV1ScoringsConsolidatedDailyQueryKey>
  >({
    queryKey: getStatisticsV1ScoringsConsolidatedDailyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.v1.Scorings.consolidated.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsV1ScoringsConsolidatedDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1ScoringsConsolidatedDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatisticsV1ScoringsConsolidatedDailyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatisticsV1ScoringsConsolidatedDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1ScoringsConsolidatedDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatisticsV1ScoringsConsolidatedDailyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatisticsV1ScoringsIndividualIndexQueryKey(
  options?: Parameters<typeof client.statistics.v1.Scorings.individual.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Scorings/individual/', keyArgs] as const
}

export function getStatisticsV1ScoringsIndividualIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.statistics.v1.Scorings.individual.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsV1ScoringsIndividualIndexQueryKey>
  >({
    queryKey: getStatisticsV1ScoringsIndividualIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.v1.Scorings.individual.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsV1ScoringsIndividualIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1ScoringsIndividualIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Scorings.individual.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatisticsV1ScoringsIndividualIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatisticsV1ScoringsIndividualIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1ScoringsIndividualIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Scorings.individual.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatisticsV1ScoringsIndividualIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatisticsV1ScoringsIndividualDailyQueryKey(
  options?: Parameters<typeof client.statistics.v1.Scorings.individual.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Scorings/individual/daily', keyArgs] as const
}

export function getStatisticsV1ScoringsIndividualDailyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.statistics.v1.Scorings.individual.daily.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsV1ScoringsIndividualDailyQueryKey>
  >({
    queryKey: getStatisticsV1ScoringsIndividualDailyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.v1.Scorings.individual.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsV1ScoringsIndividualDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1ScoringsIndividualDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Scorings.individual.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatisticsV1ScoringsIndividualDailyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatisticsV1ScoringsIndividualDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1ScoringsIndividualDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Scorings.individual.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatisticsV1ScoringsIndividualDailyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatisticsV1StatisticsConsolidatedQueryKey(
  options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Statistics/consolidated', keyArgs] as const
}

export function getStatisticsV1StatisticsConsolidatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsV1StatisticsConsolidatedQueryKey>
  >({
    queryKey: getStatisticsV1StatisticsConsolidatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.v1.Statistics.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsV1StatisticsConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1StatisticsConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatisticsV1StatisticsConsolidatedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatisticsV1StatisticsConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1StatisticsConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatisticsV1StatisticsConsolidatedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatisticsV1StatisticsConsolidatedDailyQueryKey(
  options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Statistics/consolidated/daily', keyArgs] as const
}

export function getStatisticsV1StatisticsConsolidatedDailyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.daily.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsV1StatisticsConsolidatedDailyQueryKey>
  >({
    queryKey: getStatisticsV1StatisticsConsolidatedDailyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.v1.Statistics.consolidated.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsV1StatisticsConsolidatedDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1StatisticsConsolidatedDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatisticsV1StatisticsConsolidatedDailyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatisticsV1StatisticsConsolidatedDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1StatisticsConsolidatedDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatisticsV1StatisticsConsolidatedDailyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatisticsV1StatisticsIndividualIndexQueryKey(
  options?: Parameters<typeof client.statistics.v1.Statistics.individual.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Statistics/individual/', keyArgs] as const
}

export function getStatisticsV1StatisticsIndividualIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.statistics.v1.Statistics.individual.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsV1StatisticsIndividualIndexQueryKey>
  >({
    queryKey: getStatisticsV1StatisticsIndividualIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.v1.Statistics.individual.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsV1StatisticsIndividualIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1StatisticsIndividualIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Statistics.individual.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatisticsV1StatisticsIndividualIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatisticsV1StatisticsIndividualIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1StatisticsIndividualIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Statistics.individual.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatisticsV1StatisticsIndividualIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatisticsV1StatisticsIndividualDailyIndexQueryKey(
  options?: Parameters<typeof client.statistics.v1.Statistics.individual.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Statistics/individual/daily/', keyArgs] as const
}

export function getStatisticsV1StatisticsIndividualDailyIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.statistics.v1.Statistics.individual.daily.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsV1StatisticsIndividualDailyIndexQueryKey>
  >({
    queryKey: getStatisticsV1StatisticsIndividualDailyIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.v1.Statistics.individual.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsV1StatisticsIndividualDailyIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1StatisticsIndividualDailyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Statistics.individual.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatisticsV1StatisticsIndividualDailyIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatisticsV1StatisticsIndividualDailyIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsV1StatisticsIndividualDailyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.v1.Statistics.individual.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatisticsV1StatisticsIndividualDailyIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
