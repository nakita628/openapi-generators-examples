import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getDistrictKey() {
  return ['district'] as const
}

export function getDistrictsKey() {
  return ['districts'] as const
}

export function getEventKey() {
  return ['event'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getMatchKey() {
  return ['match'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getTeamKey() {
  return ['team'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getDistrictDistrictKeyEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
) {
  return ['district', '/district/{district_key}/events', toValue(params)] as const
}

export function getDistrictDistrictKeyEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: Parameters<ReturnType<typeof client.district>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictDistrictKeyEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .district(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictDistrictKeyEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictDistrictKeyEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictDistrictKeyEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .district(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyEventsKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
) {
  return ['district', '/district/{district_key}/events/keys', toValue(params)] as const
}

export function getDistrictDistrictKeyEventsKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: Parameters<ReturnType<typeof client.district>['events']['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictDistrictKeyEventsKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .district(toValue(params))
        .events.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictDistrictKeyEventsKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictDistrictKeyEventsKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['events']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictDistrictKeyEventsKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .district(toValue(params))
          .events.keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyEventsSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
) {
  return ['district', '/district/{district_key}/events/simple', toValue(params)] as const
}

export function getDistrictDistrictKeyEventsSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: Parameters<ReturnType<typeof client.district>['events']['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictDistrictKeyEventsSimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .district(toValue(params))
        .events.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictDistrictKeyEventsSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictDistrictKeyEventsSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['events']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictDistrictKeyEventsSimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .district(toValue(params))
          .events.simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyRankingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
) {
  return ['district', '/district/{district_key}/rankings', toValue(params)] as const
}

export function getDistrictDistrictKeyRankingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: Parameters<ReturnType<typeof client.district>['rankings']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictDistrictKeyRankingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .district(toValue(params))
        .rankings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictDistrictKeyRankings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictDistrictKeyRankingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['rankings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictDistrictKeyRankingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .district(toValue(params))
          .rankings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
) {
  return ['district', '/district/{district_key}/teams', toValue(params)] as const
}

export function getDistrictDistrictKeyTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: Parameters<ReturnType<typeof client.district>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictDistrictKeyTeamsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .district(toValue(params))
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictDistrictKeyTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictDistrictKeyTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictDistrictKeyTeamsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .district(toValue(params))
          .teams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyTeamsKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
) {
  return ['district', '/district/{district_key}/teams/keys', toValue(params)] as const
}

export function getDistrictDistrictKeyTeamsKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: Parameters<ReturnType<typeof client.district>['teams']['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictDistrictKeyTeamsKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .district(toValue(params))
        .teams.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictDistrictKeyTeamsKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictDistrictKeyTeamsKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['teams']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictDistrictKeyTeamsKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .district(toValue(params))
          .teams.keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyTeamsSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
) {
  return ['district', '/district/{district_key}/teams/simple', toValue(params)] as const
}

export function getDistrictDistrictKeyTeamsSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: Parameters<ReturnType<typeof client.district>['teams']['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictDistrictKeyTeamsSimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .district(toValue(params))
        .teams.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictDistrictKeyTeamsSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.district>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictDistrictKeyTeamsSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['teams']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictDistrictKeyTeamsSimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .district(toValue(params))
          .teams.simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictsYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
) {
  return ['districts', '/districts/{year}', toValue(params)] as const
}

export function getDistrictsYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictsYearQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .districts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictsYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictsYearQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .districts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}', toValue(params)] as const
}

export function getEventEventKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyAlliancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/alliances', toValue(params)] as const
}

export function getEventEventKeyAlliancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['alliances']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyAlliancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .alliances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyAlliances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyAlliancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['alliances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyAlliancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .alliances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyAwardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/awards', toValue(params)] as const
}

export function getEventEventKeyAwardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['awards']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyAwardsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .awards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyAwards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyAwardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['awards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyAwardsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .awards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyDistrictPointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/district_points', toValue(params)] as const
}

export function getEventEventKeyDistrictPointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['district_points']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyDistrictPointsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .district_points.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyDistrictPoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyDistrictPointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['district_points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyDistrictPointsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .district_points.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyInsightsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/insights', toValue(params)] as const
}

export function getEventEventKeyInsightsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['insights']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyInsightsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .insights.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyInsights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyInsightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['insights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyInsightsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .insights.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/matches', toValue(params)] as const
}

export function getEventEventKeyMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyMatchesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyMatchesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyMatchesKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/matches/keys', toValue(params)] as const
}

export function getEventEventKeyMatchesKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['matches']['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyMatchesKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .matches.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyMatchesKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyMatchesKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['matches']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyMatchesKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .matches.keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyMatchesSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/matches/simple', toValue(params)] as const
}

export function getEventEventKeyMatchesSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['matches']['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyMatchesSimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .matches.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyMatchesSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyMatchesSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['matches']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyMatchesSimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .matches.simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyMatchesTimeseriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/matches/timeseries', toValue(params)] as const
}

export function getEventEventKeyMatchesTimeseriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['matches']['timeseries']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyMatchesTimeseriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .matches.timeseries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyMatchesTimeseries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyMatchesTimeseriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['matches']['timeseries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyMatchesTimeseriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .matches.timeseries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyOprsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/oprs', toValue(params)] as const
}

export function getEventEventKeyOprsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['oprs']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyOprsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .oprs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyOprs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyOprsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['oprs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyOprsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .oprs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyPredictionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/predictions', toValue(params)] as const
}

export function getEventEventKeyPredictionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['predictions']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyPredictionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .predictions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyPredictions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyPredictionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['predictions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyPredictionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .predictions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyRankingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/rankings', toValue(params)] as const
}

export function getEventEventKeyRankingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['rankings']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyRankingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .rankings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyRankings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyRankingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['rankings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyRankingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .rankings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeySimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/simple', toValue(params)] as const
}

export function getEventEventKeySimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeySimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeySimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeySimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeySimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/teams', toValue(params)] as const
}

export function getEventEventKeyTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyTeamsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyTeamsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .teams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyTeamsKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/teams/keys', toValue(params)] as const
}

export function getEventEventKeyTeamsKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['teams']['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyTeamsKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .teams.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyTeamsKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyTeamsKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyTeamsKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .teams.keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyTeamsSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/teams/simple', toValue(params)] as const
}

export function getEventEventKeyTeamsSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['teams']['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyTeamsSimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .teams.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyTeamsSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyTeamsSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyTeamsSimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .teams.simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventKeyTeamsStatusesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_key}/teams/statuses', toValue(params)] as const
}

export function getEventEventKeyTeamsStatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: Parameters<ReturnType<typeof client.event>['teams']['statuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventKeyTeamsStatusesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .teams.statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventKeyTeamsStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventKeyTeamsStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventKeyTeamsStatusesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .teams.statuses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{year}', toValue(params)] as const
}

export function getEventsYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsYearQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsYearQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsYearKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{year}/keys', toValue(params)] as const
}

export function getEventsYearKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsYearKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsYearKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsYearKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsYearKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsYearSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{year}/simple', toValue(params)] as const
}

export function getEventsYearSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsYearSimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsYearSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsYearSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsYearSimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMatchMatchKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
) {
  return ['match', '/match/{match_key}', toValue(params)] as const
}

export function getMatchMatchKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
  options?: Parameters<ReturnType<typeof client.match>['get']>[0],
) {
  return {
    queryKey: computed(() => getMatchMatchKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .match(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMatchMatchKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.match>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.match>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.match>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMatchMatchKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMatchMatchKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .match(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMatchMatchKeySimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
) {
  return ['match', '/match/{match_key}/simple', toValue(params)] as const
}

export function getMatchMatchKeySimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
  options?: Parameters<ReturnType<typeof client.match>['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getMatchMatchKeySimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .match(toValue(params))
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMatchMatchKeySimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMatchMatchKeySimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMatchMatchKeySimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .match(toValue(params))
          .simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMatchMatchKeyTimeseriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
) {
  return ['match', '/match/{match_key}/timeseries', toValue(params)] as const
}

export function getMatchMatchKeyTimeseriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
  options?: Parameters<ReturnType<typeof client.match>['timeseries']['get']>[0],
) {
  return {
    queryKey: computed(() => getMatchMatchKeyTimeseriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .match(toValue(params))
        .timeseries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMatchMatchKeyTimeseries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMatchMatchKeyTimeseriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['timeseries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMatchMatchKeyTimeseriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .match(toValue(params))
          .timeseries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMatchMatchKeyZebraMotionworksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
) {
  return ['match', '/match/{match_key}/zebra_motionworks', toValue(params)] as const
}

export function getMatchMatchKeyZebraMotionworksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
  options?: Parameters<ReturnType<typeof client.match>['zebra_motionworks']['get']>[0],
) {
  return {
    queryKey: computed(() => getMatchMatchKeyZebraMotionworksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .match(toValue(params))
        .zebra_motionworks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMatchMatchKeyZebraMotionworks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.match>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMatchMatchKeyZebraMotionworksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['zebra_motionworks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMatchMatchKeyZebraMotionworksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .match(toValue(params))
          .zebra_motionworks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions(options?: Parameters<typeof client.status.get>[0]) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.get({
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

export function getTeamTeamKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}', toValue(params)] as const
}

export function getTeamTeamKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyAwardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/awards', toValue(params)] as const
}

export function getTeamTeamKeyAwardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['awards']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyAwardsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .awards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyAwards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyAwardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['awards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyAwardsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .awards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyAwardsYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['awards']>[0]>,
) {
  return ['team', '/team/{team_key}/awards/{year}', toValue(params), toValue(params2)] as const
}

export function getTeamTeamKeyAwardsYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['awards']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['awards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyAwardsYearQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .awards(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyAwardsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['awards']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyAwardsYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['awards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyAwardsYearQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .awards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyDistrictsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/districts', toValue(params)] as const
}

export function getTeamTeamKeyDistrictsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['districts']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyDistrictsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .districts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyDistricts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyDistrictsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['districts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyDistrictsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .districts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyAwardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/event/{event_key}/awards',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyEventEventKeyAwardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventEventKeyAwardsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .event(toValue(params2))
        .awards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventEventKeyAwards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventEventKeyAwardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventEventKeyAwardsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .event(toValue(params2))
          .awards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/event/{event_key}/matches',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyEventEventKeyMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventEventKeyMatchesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .event(toValue(params2))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventEventKeyMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventEventKeyMatchesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .event(toValue(params2))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyMatchesKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/event/{event_key}/matches/keys',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyEventEventKeyMatchesKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.team>['event']>['matches']['keys']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventEventKeyMatchesKeysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .event(toValue(params2))
        .matches.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventEventKeyMatchesKeys<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['keys']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['keys']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.team>['event']>['matches']['keys']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.team>['event']>['matches']['keys']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.team>['event']>['matches']['keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventEventKeyMatchesKeysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .event(toValue(params2))
          .matches.keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/event/{event_key}/matches/simple',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyEventEventKeyMatchesSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.team>['event']>['matches']['simple']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .event(toValue(params2))
        .matches.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventEventKeyMatchesSimple<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['simple']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['simple']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.team>['event']>['matches']['simple']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.team>['event']>['matches']['simple']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.team>['event']>['matches']['simple']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .event(toValue(params2))
          .matches.simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/event/{event_key}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyEventEventKeyStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventEventKeyStatusQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .event(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventEventKeyStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['event']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventEventKeyStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventEventKeyStatusQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .event(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/events', toValue(params)] as const
}

export function getTeamTeamKeyEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/events/keys', toValue(params)] as const
}

export function getTeamTeamKeyEventsKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['events']['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventsKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .events.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventsKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventsKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['events']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventsKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .events.keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/events/simple', toValue(params)] as const
}

export function getTeamTeamKeyEventsSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['events']['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventsSimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .events.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventsSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventsSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['events']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventsSimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .events.simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
) {
  return ['team', '/team/{team_key}/events/{year}', toValue(params), toValue(params2)] as const
}

export function getTeamTeamKeyEventsYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventsYearQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .events(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventsYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventsYearQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .events(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsYearKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
) {
  return ['team', '/team/{team_key}/events/{year}/keys', toValue(params), toValue(params2)] as const
}

export function getTeamTeamKeyEventsYearKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventsYearKeysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .events(toValue(params2))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventsYearKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventsYearKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventsYearKeysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .events(toValue(params2))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsYearSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/events/{year}/simple',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyEventsYearSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventsYearSimpleQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .events(toValue(params2))
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventsYearSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventsYearSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventsYearSimpleQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .events(toValue(params2))
          .simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsYearStatusesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/events/{year}/statuses',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyEventsYearStatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyEventsYearStatusesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .events(toValue(params2))
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyEventsYearStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyEventsYearStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyEventsYearStatusesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .events(toValue(params2))
          .statuses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyMatchesYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
) {
  return ['team', '/team/{team_key}/matches/{year}', toValue(params), toValue(params2)] as const
}

export function getTeamTeamKeyMatchesYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyMatchesYearQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .matches(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyMatchesYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyMatchesYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyMatchesYearQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .matches(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyMatchesYearKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/matches/{year}/keys',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyMatchesYearKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyMatchesYearKeysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .matches(toValue(params2))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyMatchesYearKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyMatchesYearKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyMatchesYearKeysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .matches(toValue(params2))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyMatchesYearSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/matches/{year}/simple',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyMatchesYearSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyMatchesYearSimpleQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .matches(toValue(params2))
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyMatchesYearSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['matches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyMatchesYearSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyMatchesYearSimpleQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .matches(toValue(params2))
          .simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyMediaTagMediaTagQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']['tag']>[0]>,
) {
  return [
    'team',
    '/team/{team_key}/media/tag/{media_tag}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamTeamKeyMediaTagMediaTagQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']['tag']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyMediaTagMediaTagQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .media.tag(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyMediaTagMediaTag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']['tag']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyMediaTagMediaTagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyMediaTagMediaTagQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .media.tag(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyMediaTagMediaTagYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']['tag']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>>[0]
  >,
) {
  return [
    'team',
    '/team/{team_key}/media/tag/{media_tag}/{year}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getTeamTeamKeyMediaTagMediaTagYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']['tag']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyMediaTagMediaTagYearQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .media.tag(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyMediaTagMediaTagYear<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']['tag']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyMediaTagMediaTagYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTeamTeamKeyMediaTagMediaTagYearQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .media.tag(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyMediaYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']>[0]>,
) {
  return ['team', '/team/{team_key}/media/{year}', toValue(params), toValue(params2)] as const
}

export function getTeamTeamKeyMediaYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['media']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyMediaYearQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .media(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyMediaYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.team>['media']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyMediaYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['media']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyMediaYearQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .media(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyRobotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/robots', toValue(params)] as const
}

export function getTeamTeamKeyRobotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['robots']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyRobotsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .robots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyRobots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyRobotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['robots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyRobotsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .robots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeySimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/simple', toValue(params)] as const
}

export function getTeamTeamKeySimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeySimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeySimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeySimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeySimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeySocialMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/social_media', toValue(params)] as const
}

export function getTeamTeamKeySocialMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['social_media']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeySocialMediaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .social_media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeySocialMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeySocialMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['social_media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeySocialMediaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .social_media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamKeyYearsParticipatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{team_key}/years_participated', toValue(params)] as const
}

export function getTeamTeamKeyYearsParticipatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['years_participated']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamKeyYearsParticipatedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .years_participated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamKeyYearsParticipated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamKeyYearsParticipatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['years_participated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamKeyYearsParticipatedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .years_participated.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsPageNumQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{page_num}', toValue(params)] as const
}

export function getTeamsPageNumQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsPageNumQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsPageNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsPageNumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsPageNumQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsPageNumKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{page_num}/keys', toValue(params)] as const
}

export function getTeamsPageNumKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsPageNumKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsPageNumKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsPageNumKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsPageNumKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsPageNumSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{page_num}/simple', toValue(params)] as const
}

export function getTeamsPageNumSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsPageNumSimpleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsPageNumSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsPageNumSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsPageNumSimpleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsYearPageNumQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
) {
  return ['teams', '/teams/{year}/{page_num}', toValue(params), toValue(params2)] as const
}

export function getTeamsYearPageNumQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsYearPageNumQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsYearPageNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsYearPageNumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsYearPageNumQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsYearPageNumKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
) {
  return ['teams', '/teams/{year}/{page_num}/keys', toValue(params), toValue(params2)] as const
}

export function getTeamsYearPageNumKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsYearPageNumKeysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))(toValue(params2))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsYearPageNumKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsYearPageNumKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsYearPageNumKeysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))(toValue(params2))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsYearPageNumSimpleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
) {
  return ['teams', '/teams/{year}/{page_num}/simple', toValue(params), toValue(params2)] as const
}

export function getTeamsYearPageNumSimpleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsYearPageNumSimpleQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))(toValue(params2))
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsYearPageNumSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsYearPageNumSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsYearPageNumSimpleQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))(toValue(params2))
          .simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
