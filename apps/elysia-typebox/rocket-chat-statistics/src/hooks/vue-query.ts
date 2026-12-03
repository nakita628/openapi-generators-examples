import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getApiV1StatisticsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['statistics.list']['get']>[0],
) {
  return {
    queryKey: getApiV1StatisticsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['statistics.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['statistics.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatisticsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['statistics.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StatisticsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['statistics.list'].get({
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

export function getApiV1StatisticsQueryKey(
  options: Parameters<typeof client.api.v1.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/statistics', keyArgs] as const
}

export function getApiV1StatisticsQueryOptions(
  options: Parameters<typeof client.api.v1.statistics.get>[0],
) {
  return {
    queryKey: getApiV1StatisticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.statistics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.statistics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StatisticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.statistics.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiV1EngagementDashboardUsersNewUsersQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']
  >[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardUsersNewUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users['new-users'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['users']['new-users']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardUsersNewUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardUsersNewUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].users['new-users'].get({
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

export function getApiV1EngagementDashboardUsersActiveUsersQueryKey(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/engagement-dashboard/users/active-users', keyArgs] as const
}

export function getApiV1EngagementDashboardUsersActiveUsersQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
  >[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardUsersActiveUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users['active-users'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['users']['active-users']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardUsersActiveUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardUsersActiveUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].users[
          'active-users'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
  >[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users[
        'users-by-time-of-the-day-in-a-week'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['users']['users-by-time-of-the-day-in-a-week']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].users[
          'users-by-time-of-the-day-in-a-week'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
  >[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users['chat-busier'][
        'hourly-data'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['hourly-data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardUsersChatBusierHourlyDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].users['chat-busier'][
          'hourly-data'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
  >[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].users['chat-busier'][
        'weekly-data'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['users']['chat-busier']['weekly-data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardUsersChatBusierWeeklyDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].users['chat-busier'][
          'weekly-data'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiV1EngagementDashboardMessagesMessagesSentQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
  >[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardMessagesMessagesSentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].messages[
        'messages-sent'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['messages']['messages-sent']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardMessagesMessagesSentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardMessagesMessagesSentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].messages[
          'messages-sent'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiV1EngagementDashboardMessagesOriginQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']
  >[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardMessagesOriginQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].messages.origin.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['messages']['origin']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardMessagesOriginQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardMessagesOriginQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].messages.origin.get({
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

export function getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
  >[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].messages[
        'top-five-popular-channels'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['engagement-dashboard']['messages']['top-five-popular-channels']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardMessagesTopFivePopularChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].messages[
          'top-five-popular-channels'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiV1EngagementDashboardChannelsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>[0],
) {
  return {
    queryKey: getApiV1EngagementDashboardChannelsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['engagement-dashboard'].channels.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['engagement-dashboard']['channels']['list']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EngagementDashboardChannelsListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1EngagementDashboardChannelsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['engagement-dashboard'].channels.list.get({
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
