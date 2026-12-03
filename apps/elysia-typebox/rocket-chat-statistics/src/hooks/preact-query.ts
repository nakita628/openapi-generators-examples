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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1StatisticsListQueryKey(
  options: Parameters<(typeof client.api.v1)['statistics.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/statistics.list', keyArgs] as const
}

export function getApiV1StatisticsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['statistics.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatisticsListQueryKey>
  >({
    queryKey: getApiV1StatisticsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['statistics.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1StatisticsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatisticsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['statistics.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1StatisticsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1StatisticsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatisticsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['statistics.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1StatisticsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1StatisticsQueryKey(
  options: Parameters<typeof client.api.v1.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/statistics', keyArgs] as const
}

export function getApiV1StatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statistics.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatisticsQueryKey>
  >({
    queryKey: getApiV1StatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.statistics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Statistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statistics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.statistics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1StatisticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Statistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statistics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.statistics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1StatisticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1StatisticsTelemetryMutationKey() {
  return ['api', '/api/v1/statistics.telemetry', 'POST'] as const
}

export function getPostApiV1StatisticsTelemetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['statistics.telemetry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['statistics.telemetry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['statistics.telemetry']['post']>[0]
      options: Parameters<(typeof client.api.v1)['statistics.telemetry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatisticsTelemetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['statistics.telemetry'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatisticsTelemetry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['statistics.telemetry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['statistics.telemetry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['statistics.telemetry']['post']>[0]
          options: Parameters<(typeof client.api.v1)['statistics.telemetry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatisticsTelemetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardUsersNewUsersQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/engagement-dashboard/users/new-users', keyArgs] as const
}

export function getApiV1EngagementDashboardUsersNewUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardUsersNewUsersQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardUsersNewUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users['new-users'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardUsersNewUsers<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersNewUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardUsersNewUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardUsersNewUsers<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersNewUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardUsersNewUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardUsersActiveUsersQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/engagement-dashboard/users/active-users', keyArgs] as const
}

export function getApiV1EngagementDashboardUsersActiveUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardUsersActiveUsersQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardUsersActiveUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users['active-users'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardUsersActiveUsers<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersActiveUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardUsersActiveUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardUsersActiveUsers<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersActiveUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardUsersActiveUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/engagement-dashboard/users/users-by-time-of-the-day-in-a-week',
    keyArgs,
  ] as const
}

export function getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users[
        'users-by-time-of-the-day-in-a-week'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeek<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeek<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/engagement-dashboard/users/chat-busier/hourly-data', keyArgs] as const
}

export function getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users['chat-busier'][
        'hourly-data'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardUsersChatBusierHourlyData<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardUsersChatBusierHourlyData<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/engagement-dashboard/users/chat-busier/weekly-data', keyArgs] as const
}

export function getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users['chat-busier'][
        'weekly-data'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardUsersChatBusierWeeklyData<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardUsersChatBusierWeeklyData<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardMessagesMessagesSentQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/engagement-dashboard/messages/messages-sent', keyArgs] as const
}

export function getApiV1EngagementDashboardMessagesMessagesSentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardMessagesMessagesSentQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardMessagesMessagesSentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].messages[
        'messages-sent'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardMessagesMessagesSent<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardMessagesMessagesSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardMessagesMessagesSentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardMessagesMessagesSent<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardMessagesMessagesSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardMessagesMessagesSentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardMessagesOriginQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/engagement-dashboard/messages/origin', keyArgs] as const
}

export function getApiV1EngagementDashboardMessagesOriginQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardMessagesOriginQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardMessagesOriginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].messages.origin.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardMessagesOrigin<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardMessagesOriginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardMessagesOriginQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardMessagesOrigin<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardMessagesOriginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardMessagesOriginQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/engagement-dashboard/messages/top-five-popular-channels',
    keyArgs,
  ] as const
}

export function getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].messages[
        'top-five-popular-channels'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardMessagesTopFivePopularChannels<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardMessagesTopFivePopularChannels<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EngagementDashboardChannelsListQueryKey(
  options: Parameters<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/engagement-dashboard/channels/list', keyArgs] as const
}

export function getApiV1EngagementDashboardChannelsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EngagementDashboardChannelsListQueryKey>
  >({
    queryKey: getApiV1EngagementDashboardChannelsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].channels.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EngagementDashboardChannelsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardChannelsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EngagementDashboardChannelsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EngagementDashboardChannelsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EngagementDashboardChannelsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EngagementDashboardChannelsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
