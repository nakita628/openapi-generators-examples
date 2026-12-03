import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getMobilesdkStageTrackGetTrackV1QueryOptions(
  options?: Parameters<typeof client.mobilesdk.stage.track.get_track.v1.get>[0],
) {
  return {
    queryKey: getMobilesdkStageTrackGetTrackV1QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mobilesdk.stage.track.get_track.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mobilesdk.stage.track.get_track.v1.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMobilesdkStageTrackGetTrackV1QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMobilesdkStageTrackGetTrackV1QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mobilesdk.stage.track.get_track.v1.get({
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

export function getStatisticsV1ScoringsConsolidatedQueryKey(
  options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Scorings/consolidated', keyArgs] as const
}

export function getStatisticsV1ScoringsConsolidatedQueryOptions(
  options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.get>[0],
) {
  return {
    queryKey: getStatisticsV1ScoringsConsolidatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.v1.Scorings.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsV1ScoringsConsolidatedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStatisticsV1ScoringsConsolidatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.v1.Scorings.consolidated.get({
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

export function getStatisticsV1ScoringsConsolidatedDailyQueryKey(
  options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Scorings/consolidated/daily', keyArgs] as const
}

export function getStatisticsV1ScoringsConsolidatedDailyQueryOptions(
  options?: Parameters<typeof client.statistics.v1.Scorings.consolidated.daily.get>[0],
) {
  return {
    queryKey: getStatisticsV1ScoringsConsolidatedDailyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.v1.Scorings.consolidated.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Scorings.consolidated.daily.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsV1ScoringsConsolidatedDailyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStatisticsV1ScoringsConsolidatedDailyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.v1.Scorings.consolidated.daily.get({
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

export function getStatisticsV1ScoringsIndividualIndexQueryKey(
  options?: Parameters<typeof client.statistics.v1.Scorings.individual.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Scorings/individual/', keyArgs] as const
}

export function getStatisticsV1ScoringsIndividualIndexQueryOptions(
  options?: Parameters<typeof client.statistics.v1.Scorings.individual.get>[0],
) {
  return {
    queryKey: getStatisticsV1ScoringsIndividualIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.v1.Scorings.individual.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsV1ScoringsIndividualIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStatisticsV1ScoringsIndividualIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.v1.Scorings.individual.get({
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

export function getStatisticsV1ScoringsIndividualDailyQueryKey(
  options?: Parameters<typeof client.statistics.v1.Scorings.individual.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Scorings/individual/daily', keyArgs] as const
}

export function getStatisticsV1ScoringsIndividualDailyQueryOptions(
  options?: Parameters<typeof client.statistics.v1.Scorings.individual.daily.get>[0],
) {
  return {
    queryKey: getStatisticsV1ScoringsIndividualDailyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.v1.Scorings.individual.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Scorings.individual.daily.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsV1ScoringsIndividualDailyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStatisticsV1ScoringsIndividualDailyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.v1.Scorings.individual.daily.get({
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

export function getStatisticsV1StatisticsConsolidatedQueryKey(
  options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Statistics/consolidated', keyArgs] as const
}

export function getStatisticsV1StatisticsConsolidatedQueryOptions(
  options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.get>[0],
) {
  return {
    queryKey: getStatisticsV1StatisticsConsolidatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.v1.Statistics.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsV1StatisticsConsolidatedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStatisticsV1StatisticsConsolidatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.v1.Statistics.consolidated.get({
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

export function getStatisticsV1StatisticsConsolidatedDailyQueryKey(
  options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Statistics/consolidated/daily', keyArgs] as const
}

export function getStatisticsV1StatisticsConsolidatedDailyQueryOptions(
  options?: Parameters<typeof client.statistics.v1.Statistics.consolidated.daily.get>[0],
) {
  return {
    queryKey: getStatisticsV1StatisticsConsolidatedDailyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.v1.Statistics.consolidated.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Statistics.consolidated.daily.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsV1StatisticsConsolidatedDailyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStatisticsV1StatisticsConsolidatedDailyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.v1.Statistics.consolidated.daily.get({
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

export function getStatisticsV1StatisticsIndividualIndexQueryKey(
  options?: Parameters<typeof client.statistics.v1.Statistics.individual.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Statistics/individual/', keyArgs] as const
}

export function getStatisticsV1StatisticsIndividualIndexQueryOptions(
  options?: Parameters<typeof client.statistics.v1.Statistics.individual.get>[0],
) {
  return {
    queryKey: getStatisticsV1StatisticsIndividualIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.v1.Statistics.individual.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsV1StatisticsIndividualIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStatisticsV1StatisticsIndividualIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.v1.Statistics.individual.get({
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

export function getStatisticsV1StatisticsIndividualDailyIndexQueryKey(
  options?: Parameters<typeof client.statistics.v1.Statistics.individual.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/v1/Statistics/individual/daily/', keyArgs] as const
}

export function getStatisticsV1StatisticsIndividualDailyIndexQueryOptions(
  options?: Parameters<typeof client.statistics.v1.Statistics.individual.daily.get>[0],
) {
  return {
    queryKey: getStatisticsV1StatisticsIndividualDailyIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.v1.Statistics.individual.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.v1.Statistics.individual.daily.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsV1StatisticsIndividualDailyIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStatisticsV1StatisticsIndividualDailyIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.v1.Statistics.individual.daily.get({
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
