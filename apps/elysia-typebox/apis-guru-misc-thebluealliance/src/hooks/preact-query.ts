import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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
  params: Parameters<typeof client.district>[0],
) {
  return ['district', '/district/{district_key}/events', params] as const
}

export function getDistrictDistrictKeyEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: Parameters<ReturnType<typeof client.district>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictDistrictKeyEventsQueryKey>
  >({
    queryKey: getDistrictDistrictKeyEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .district(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyEventsQueryKey>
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
      ...getDistrictDistrictKeyEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictDistrictKeyEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictDistrictKeyEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyEventsKeysQueryKey(
  params: Parameters<typeof client.district>[0],
) {
  return ['district', '/district/{district_key}/events/keys', params] as const
}

export function getDistrictDistrictKeyEventsKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: Parameters<ReturnType<typeof client.district>['events']['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictDistrictKeyEventsKeysQueryKey>
  >({
    queryKey: getDistrictDistrictKeyEventsKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .district(params)
        .events.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyEventsKeysQueryKey>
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
      ...getDistrictDistrictKeyEventsKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictDistrictKeyEventsKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['events']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyEventsKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['events']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictDistrictKeyEventsKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyEventsSimpleQueryKey(
  params: Parameters<typeof client.district>[0],
) {
  return ['district', '/district/{district_key}/events/simple', params] as const
}

export function getDistrictDistrictKeyEventsSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: Parameters<ReturnType<typeof client.district>['events']['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictDistrictKeyEventsSimpleQueryKey>
  >({
    queryKey: getDistrictDistrictKeyEventsSimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .district(params)
        .events.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyEventsSimpleQueryKey>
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
      ...getDistrictDistrictKeyEventsSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictDistrictKeyEventsSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['events']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyEventsSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['events']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictDistrictKeyEventsSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyRankingsQueryKey(
  params: Parameters<typeof client.district>[0],
) {
  return ['district', '/district/{district_key}/rankings', params] as const
}

export function getDistrictDistrictKeyRankingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: Parameters<ReturnType<typeof client.district>['rankings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictDistrictKeyRankingsQueryKey>
  >({
    queryKey: getDistrictDistrictKeyRankingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .district(params)
        .rankings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyRankingsQueryKey>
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
      ...getDistrictDistrictKeyRankingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictDistrictKeyRankings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['rankings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyRankingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['rankings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictDistrictKeyRankingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyTeamsQueryKey(params: Parameters<typeof client.district>[0]) {
  return ['district', '/district/{district_key}/teams', params] as const
}

export function getDistrictDistrictKeyTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: Parameters<ReturnType<typeof client.district>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictDistrictKeyTeamsQueryKey>
  >({
    queryKey: getDistrictDistrictKeyTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .district(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyTeamsQueryKey>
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
      ...getDistrictDistrictKeyTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictDistrictKeyTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictDistrictKeyTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyTeamsKeysQueryKey(
  params: Parameters<typeof client.district>[0],
) {
  return ['district', '/district/{district_key}/teams/keys', params] as const
}

export function getDistrictDistrictKeyTeamsKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: Parameters<ReturnType<typeof client.district>['teams']['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictDistrictKeyTeamsKeysQueryKey>
  >({
    queryKey: getDistrictDistrictKeyTeamsKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .district(params)
        .teams.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyTeamsKeysQueryKey>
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
      ...getDistrictDistrictKeyTeamsKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictDistrictKeyTeamsKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['teams']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyTeamsKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['teams']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictDistrictKeyTeamsKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictDistrictKeyTeamsSimpleQueryKey(
  params: Parameters<typeof client.district>[0],
) {
  return ['district', '/district/{district_key}/teams/simple', params] as const
}

export function getDistrictDistrictKeyTeamsSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: Parameters<ReturnType<typeof client.district>['teams']['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictDistrictKeyTeamsSimpleQueryKey>
  >({
    queryKey: getDistrictDistrictKeyTeamsSimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .district(params)
        .teams.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyTeamsSimpleQueryKey>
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
      ...getDistrictDistrictKeyTeamsSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictDistrictKeyTeamsSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district>['teams']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictDistrictKeyTeamsSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district>['teams']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictDistrictKeyTeamsSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictsYearQueryKey(params: Parameters<typeof client.districts>[0]) {
  return ['districts', '/districts/{year}', params] as const
}

export function getDistrictsYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsYearQueryKey>
  >({
    queryKey: getDistrictsYearQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .districts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDistrictsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistrictsYearQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistrictsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistrictsYearQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventEventKeyQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}', params] as const
}

export function getEventEventKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyQueryKey>
  >({
    queryKey: getEventEventKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventEventKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventEventKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventEventKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventEventKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventEventKeyAlliancesQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/alliances', params] as const
}

export function getEventEventKeyAlliancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['alliances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyAlliancesQueryKey>
  >({
    queryKey: getEventEventKeyAlliancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .alliances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyAlliancesQueryKey>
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
      ...getEventEventKeyAlliancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyAlliances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['alliances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyAlliancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['alliances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyAlliancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyAwardsQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/awards', params] as const
}

export function getEventEventKeyAwardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['awards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyAwardsQueryKey>
  >({
    queryKey: getEventEventKeyAwardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .awards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyAwardsQueryKey>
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
      ...getEventEventKeyAwardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyAwards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['awards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyAwardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['awards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyAwardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyDistrictPointsQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/district_points', params] as const
}

export function getEventEventKeyDistrictPointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['district_points']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyDistrictPointsQueryKey>
  >({
    queryKey: getEventEventKeyDistrictPointsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .district_points.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyDistrictPointsQueryKey>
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
      ...getEventEventKeyDistrictPointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyDistrictPoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['district_points']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyDistrictPointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['district_points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyDistrictPointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyInsightsQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/insights', params] as const
}

export function getEventEventKeyInsightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['insights']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyInsightsQueryKey>
  >({
    queryKey: getEventEventKeyInsightsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .insights.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyInsightsQueryKey>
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
      ...getEventEventKeyInsightsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyInsights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['insights']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyInsightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['insights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyInsightsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyMatchesQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/matches', params] as const
}

export function getEventEventKeyMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['matches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyMatchesQueryKey>
  >({
    queryKey: getEventEventKeyMatchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyMatchesQueryKey>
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
      ...getEventEventKeyMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyMatchesKeysQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/matches/keys', params] as const
}

export function getEventEventKeyMatchesKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['matches']['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyMatchesKeysQueryKey>
  >({
    queryKey: getEventEventKeyMatchesKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .matches.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyMatchesKeysQueryKey>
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
      ...getEventEventKeyMatchesKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyMatchesKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['matches']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyMatchesKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['matches']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyMatchesKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyMatchesSimpleQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/matches/simple', params] as const
}

export function getEventEventKeyMatchesSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['matches']['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyMatchesSimpleQueryKey>
  >({
    queryKey: getEventEventKeyMatchesSimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .matches.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyMatchesSimpleQueryKey>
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
      ...getEventEventKeyMatchesSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyMatchesSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['matches']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyMatchesSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['matches']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyMatchesSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyMatchesTimeseriesQueryKey(
  params: Parameters<typeof client.event>[0],
) {
  return ['event', '/event/{event_key}/matches/timeseries', params] as const
}

export function getEventEventKeyMatchesTimeseriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['matches']['timeseries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyMatchesTimeseriesQueryKey>
  >({
    queryKey: getEventEventKeyMatchesTimeseriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .matches.timeseries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyMatchesTimeseriesQueryKey>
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
      ...getEventEventKeyMatchesTimeseriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyMatchesTimeseries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['matches']['timeseries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyMatchesTimeseriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['matches']['timeseries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyMatchesTimeseriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyOprsQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/oprs', params] as const
}

export function getEventEventKeyOprsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['oprs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyOprsQueryKey>
  >({
    queryKey: getEventEventKeyOprsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .oprs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyOprsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['oprs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventEventKeyOprsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventEventKeyOprs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['oprs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyOprsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['oprs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventEventKeyOprsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventEventKeyPredictionsQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/predictions', params] as const
}

export function getEventEventKeyPredictionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['predictions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyPredictionsQueryKey>
  >({
    queryKey: getEventEventKeyPredictionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .predictions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyPredictionsQueryKey>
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
      ...getEventEventKeyPredictionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyPredictions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['predictions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyPredictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['predictions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyPredictionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyRankingsQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/rankings', params] as const
}

export function getEventEventKeyRankingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['rankings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyRankingsQueryKey>
  >({
    queryKey: getEventEventKeyRankingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .rankings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyRankingsQueryKey>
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
      ...getEventEventKeyRankingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyRankings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['rankings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyRankingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['rankings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyRankingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeySimpleQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/simple', params] as const
}

export function getEventEventKeySimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeySimpleQueryKey>
  >({
    queryKey: getEventEventKeySimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeySimpleQueryKey>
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
      ...getEventEventKeySimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeySimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeySimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeySimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyTeamsQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/teams', params] as const
}

export function getEventEventKeyTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyTeamsQueryKey>
  >({
    queryKey: getEventEventKeyTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventEventKeyTeamsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventEventKeyTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventEventKeyTeamsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventEventKeyTeamsKeysQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/teams/keys', params] as const
}

export function getEventEventKeyTeamsKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['teams']['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyTeamsKeysQueryKey>
  >({
    queryKey: getEventEventKeyTeamsKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .teams.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyTeamsKeysQueryKey>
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
      ...getEventEventKeyTeamsKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyTeamsKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['teams']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyTeamsKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyTeamsKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyTeamsSimpleQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/teams/simple', params] as const
}

export function getEventEventKeyTeamsSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['teams']['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyTeamsSimpleQueryKey>
  >({
    queryKey: getEventEventKeyTeamsSimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .teams.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyTeamsSimpleQueryKey>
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
      ...getEventEventKeyTeamsSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyTeamsSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['teams']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyTeamsSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyTeamsSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventEventKeyTeamsStatusesQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_key}/teams/statuses', params] as const
}

export function getEventEventKeyTeamsStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: Parameters<ReturnType<typeof client.event>['teams']['statuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventKeyTeamsStatusesQueryKey>
  >({
    queryKey: getEventEventKeyTeamsStatusesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .teams.statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyTeamsStatusesQueryKey>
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
      ...getEventEventKeyTeamsStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventEventKeyTeamsStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['teams']['statuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventKeyTeamsStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event>['teams']['statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventEventKeyTeamsStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventsYearQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{year}', params] as const
}

export function getEventsYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsYearQueryKey>
  >({
    queryKey: getEventsYearQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsYearQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsYearQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsYearKeysQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{year}/keys', params] as const
}

export function getEventsYearKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsYearKeysQueryKey>
  >({
    queryKey: getEventsYearKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsYearKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsYearKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsYearKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsYearKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsYearKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsYearSimpleQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{year}/simple', params] as const
}

export function getEventsYearSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsYearSimpleQueryKey>
  >({
    queryKey: getEventsYearSimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsYearSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsYearSimpleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsYearSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsYearSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsYearSimpleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMatchMatchKeyQueryKey(params: Parameters<typeof client.match>[0]) {
  return ['match', '/match/{match_key}', params] as const
}

export function getMatchMatchKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.match>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.match>[0],
  options?: Parameters<ReturnType<typeof client.match>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.match>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMatchMatchKeyQueryKey>
  >({
    queryKey: getMatchMatchKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .match(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMatchMatchKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.match>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.match>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.match>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchMatchKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMatchMatchKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMatchMatchKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.match>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.match>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.match>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchMatchKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMatchMatchKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMatchMatchKeySimpleQueryKey(params: Parameters<typeof client.match>[0]) {
  return ['match', '/match/{match_key}/simple', params] as const
}

export function getMatchMatchKeySimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.match>[0],
  options?: Parameters<ReturnType<typeof client.match>['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMatchMatchKeySimpleQueryKey>
  >({
    queryKey: getMatchMatchKeySimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .match(params)
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.match>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchMatchKeySimpleQueryKey>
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
      ...getMatchMatchKeySimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMatchMatchKeySimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.match>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.match>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchMatchKeySimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMatchMatchKeySimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMatchMatchKeyTimeseriesQueryKey(params: Parameters<typeof client.match>[0]) {
  return ['match', '/match/{match_key}/timeseries', params] as const
}

export function getMatchMatchKeyTimeseriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.match>[0],
  options?: Parameters<ReturnType<typeof client.match>['timeseries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMatchMatchKeyTimeseriesQueryKey>
  >({
    queryKey: getMatchMatchKeyTimeseriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .match(params)
        .timeseries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.match>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchMatchKeyTimeseriesQueryKey>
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
      ...getMatchMatchKeyTimeseriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMatchMatchKeyTimeseries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.match>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.match>['timeseries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchMatchKeyTimeseriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['timeseries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMatchMatchKeyTimeseriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMatchMatchKeyZebraMotionworksQueryKey(
  params: Parameters<typeof client.match>[0],
) {
  return ['match', '/match/{match_key}/zebra_motionworks', params] as const
}

export function getMatchMatchKeyZebraMotionworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.match>[0],
  options?: Parameters<ReturnType<typeof client.match>['zebra_motionworks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMatchMatchKeyZebraMotionworksQueryKey>
  >({
    queryKey: getMatchMatchKeyZebraMotionworksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .match(params)
        .zebra_motionworks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.match>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchMatchKeyZebraMotionworksQueryKey>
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
      ...getMatchMatchKeyZebraMotionworksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMatchMatchKeyZebraMotionworks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.match>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.match>['zebra_motionworks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchMatchKeyZebraMotionworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.match>['zebra_motionworks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMatchMatchKeyZebraMotionworksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamTeamKeyQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}', params] as const
}

export function getTeamTeamKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyQueryKey>
  >({
    queryKey: getTeamTeamKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamTeamKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamTeamKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamTeamKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamTeamKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamTeamKeyAwardsQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/awards', params] as const
}

export function getTeamTeamKeyAwardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['awards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyAwardsQueryKey>
  >({
    queryKey: getTeamTeamKeyAwardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .awards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyAwardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['awards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamTeamKeyAwardsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyAwards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['awards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyAwardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['awards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamTeamKeyAwardsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamTeamKeyAwardsYearQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['awards']>[0],
) {
  return ['team', '/team/{team_key}/awards/{year}', params, params2] as const
}

export function getTeamTeamKeyAwardsYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['awards']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['awards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyAwardsYearQueryKey>
  >({
    queryKey: getTeamTeamKeyAwardsYearQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .awards(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['awards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyAwardsYearQueryKey>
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
      ...getTeamTeamKeyAwardsYearQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyAwardsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['awards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['awards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyAwardsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['awards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyAwardsYearQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyDistrictsQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/districts', params] as const
}

export function getTeamTeamKeyDistrictsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['districts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyDistrictsQueryKey>
  >({
    queryKey: getTeamTeamKeyDistrictsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .districts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyDistrictsQueryKey>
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
      ...getTeamTeamKeyDistrictsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyDistricts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['districts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyDistrictsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['districts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyDistrictsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyAwardsQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
) {
  return ['team', '/team/{team_key}/event/{event_key}/awards', params, params2] as const
}

export function getTeamTeamKeyEventEventKeyAwardsQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventEventKeyAwardsQueryKey>
  >({
    queryKey: getTeamTeamKeyEventEventKeyAwardsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .event(params2)
        .awards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventEventKeyAwardsQueryKey>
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
      ...getTeamTeamKeyEventEventKeyAwardsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventEventKeyAwards<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventEventKeyAwardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['awards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventEventKeyAwardsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyMatchesQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
) {
  return ['team', '/team/{team_key}/event/{event_key}/matches', params, params2] as const
}

export function getTeamTeamKeyEventEventKeyMatchesQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesQueryKey>
  >({
    queryKey: getTeamTeamKeyEventEventKeyMatchesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .event(params2)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesQueryKey>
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
      ...getTeamTeamKeyEventEventKeyMatchesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventEventKeyMatches<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventEventKeyMatchesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyMatchesKeysQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
) {
  return ['team', '/team/{team_key}/event/{event_key}/matches/keys', params, params2] as const
}

export function getTeamTeamKeyEventEventKeyMatchesKeysQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.team>['event']>['matches']['keys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['keys']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesKeysQueryKey>
  >({
    queryKey: getTeamTeamKeyEventEventKeyMatchesKeysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .event(params2)
        .matches.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesKeysQueryKey>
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
      ...getTeamTeamKeyEventEventKeyMatchesKeysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventEventKeyMatchesKeys<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesKeysQueryKey>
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
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventEventKeyMatchesKeysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
) {
  return ['team', '/team/{team_key}/event/{event_key}/matches/simple', params, params2] as const
}

export function getTeamTeamKeyEventEventKeyMatchesSimpleQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.team>['event']>['matches']['simple']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['matches']['simple']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey>
  >({
    queryKey: getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .event(params2)
        .matches.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey>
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
      ...getTeamTeamKeyEventEventKeyMatchesSimpleQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventEventKeyMatchesSimple<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getTeamTeamKeyEventEventKeyMatchesSimpleQueryKey>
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
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventEventKeyMatchesSimpleQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventEventKeyStatusQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
) {
  return ['team', '/team/{team_key}/event/{event_key}/status', params, params2] as const
}

export function getTeamTeamKeyEventEventKeyStatusQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventEventKeyStatusQueryKey>
  >({
    queryKey: getTeamTeamKeyEventEventKeyStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .event(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventEventKeyStatusQueryKey>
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
      ...getTeamTeamKeyEventEventKeyStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventEventKeyStatus<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['event']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventEventKeyStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['event']>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventEventKeyStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/events', params] as const
}

export function getTeamTeamKeyEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventsQueryKey>
  >({
    queryKey: getTeamTeamKeyEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamTeamKeyEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamTeamKeyEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamTeamKeyEventsKeysQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/events/keys', params] as const
}

export function getTeamTeamKeyEventsKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['events']['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventsKeysQueryKey>
  >({
    queryKey: getTeamTeamKeyEventsKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .events.keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsKeysQueryKey>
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
      ...getTeamTeamKeyEventsKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventsKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['events']['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['events']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventsKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsSimpleQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/events/simple', params] as const
}

export function getTeamTeamKeyEventsSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['events']['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventsSimpleQueryKey>
  >({
    queryKey: getTeamTeamKeyEventsSimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .events.simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsSimpleQueryKey>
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
      ...getTeamTeamKeyEventsSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventsSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['events']['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['events']['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventsSimpleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsYearQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
) {
  return ['team', '/team/{team_key}/events/{year}', params, params2] as const
}

export function getTeamTeamKeyEventsYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventsYearQueryKey>
  >({
    queryKey: getTeamTeamKeyEventsYearQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .events(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsYearQueryKey>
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
      ...getTeamTeamKeyEventsYearQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventsYearQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsYearKeysQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
) {
  return ['team', '/team/{team_key}/events/{year}/keys', params, params2] as const
}

export function getTeamTeamKeyEventsYearKeysQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventsYearKeysQueryKey>
  >({
    queryKey: getTeamTeamKeyEventsYearKeysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .events(params2)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsYearKeysQueryKey>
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
      ...getTeamTeamKeyEventsYearKeysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventsYearKeys<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsYearKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventsYearKeysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsYearSimpleQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
) {
  return ['team', '/team/{team_key}/events/{year}/simple', params, params2] as const
}

export function getTeamTeamKeyEventsYearSimpleQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventsYearSimpleQueryKey>
  >({
    queryKey: getTeamTeamKeyEventsYearSimpleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .events(params2)
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsYearSimpleQueryKey>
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
      ...getTeamTeamKeyEventsYearSimpleQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventsYearSimple<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsYearSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventsYearSimpleQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyEventsYearStatusesQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
) {
  return ['team', '/team/{team_key}/events/{year}/statuses', params, params2] as const
}

export function getTeamTeamKeyEventsYearStatusesQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyEventsYearStatusesQueryKey>
  >({
    queryKey: getTeamTeamKeyEventsYearStatusesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .events(params2)
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsYearStatusesQueryKey>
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
      ...getTeamTeamKeyEventsYearStatusesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyEventsYearStatuses<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyEventsYearStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['events']>['statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyEventsYearStatusesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyMatchesYearQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
) {
  return ['team', '/team/{team_key}/matches/{year}', params, params2] as const
}

export function getTeamTeamKeyMatchesYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyMatchesYearQueryKey>
  >({
    queryKey: getTeamTeamKeyMatchesYearQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .matches(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMatchesYearQueryKey>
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
      ...getTeamTeamKeyMatchesYearQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyMatchesYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMatchesYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyMatchesYearQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyMatchesYearKeysQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
) {
  return ['team', '/team/{team_key}/matches/{year}/keys', params, params2] as const
}

export function getTeamTeamKeyMatchesYearKeysQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyMatchesYearKeysQueryKey>
  >({
    queryKey: getTeamTeamKeyMatchesYearKeysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .matches(params2)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMatchesYearKeysQueryKey>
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
      ...getTeamTeamKeyMatchesYearKeysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyMatchesYearKeys<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMatchesYearKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyMatchesYearKeysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyMatchesYearSimpleQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
) {
  return ['team', '/team/{team_key}/matches/{year}/simple', params, params2] as const
}

export function getTeamTeamKeyMatchesYearSimpleQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyMatchesYearSimpleQueryKey>
  >({
    queryKey: getTeamTeamKeyMatchesYearSimpleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .matches(params2)
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMatchesYearSimpleQueryKey>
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
      ...getTeamTeamKeyMatchesYearSimpleQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyMatchesYearSimple<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['matches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMatchesYearSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['matches']>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyMatchesYearSimpleQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyMediaTagMediaTagQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']['tag']>[0],
) {
  return ['team', '/team/{team_key}/media/tag/{media_tag}', params, params2] as const
}

export function getTeamTeamKeyMediaTagMediaTagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']['tag']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyMediaTagMediaTagQueryKey>
  >({
    queryKey: getTeamTeamKeyMediaTagMediaTagQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .media.tag(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']['tag']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMediaTagMediaTagQueryKey>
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
      ...getTeamTeamKeyMediaTagMediaTagQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyMediaTagMediaTag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']['tag']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMediaTagMediaTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyMediaTagMediaTagQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyMediaTagMediaTagYearQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']['tag']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>>[0],
) {
  return [
    'team',
    '/team/{team_key}/media/tag/{media_tag}/{year}',
    params,
    params2,
    params3,
  ] as const
}

export function getTeamTeamKeyMediaTagMediaTagYearQueryOptions<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']['tag']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.team>['media']['tag']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyMediaTagMediaTagYearQueryKey>
  >({
    queryKey: getTeamTeamKeyMediaTagMediaTagYearQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .media.tag(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']['tag']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getTeamTeamKeyMediaTagMediaTagYearQueryKey>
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
      ...getTeamTeamKeyMediaTagMediaTagYearQueryOptions<TData, TError>(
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

export function useSuspenseTeamTeamKeyMediaTagMediaTagYear<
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']['tag']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.team>['media']['tag']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getTeamTeamKeyMediaTagMediaTagYearQueryKey>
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
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyMediaTagMediaTagYearQueryOptions<TData, TError>(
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

export function getTeamTeamKeyMediaYearQueryKey(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']>[0],
) {
  return ['team', '/team/{team_key}/media/{year}', params, params2] as const
}

export function getTeamTeamKeyMediaYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.team>['media']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyMediaYearQueryKey>
  >({
    queryKey: getTeamTeamKeyMediaYearQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .media(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMediaYearQueryKey>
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
      ...getTeamTeamKeyMediaYearQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyMediaYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  params2: Parameters<ReturnType<typeof client.team>['media']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.team>['media']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyMediaYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.team>['media']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyMediaYearQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyRobotsQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/robots', params] as const
}

export function getTeamTeamKeyRobotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['robots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyRobotsQueryKey>
  >({
    queryKey: getTeamTeamKeyRobotsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .robots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyRobotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['robots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamTeamKeyRobotsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyRobots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['robots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyRobotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['robots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamTeamKeyRobotsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamTeamKeySimpleQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/simple', params] as const
}

export function getTeamTeamKeySimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeySimpleQueryKey>
  >({
    queryKey: getTeamTeamKeySimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeySimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamTeamKeySimpleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeySimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeySimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamTeamKeySimpleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamTeamKeySocialMediaQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/social_media', params] as const
}

export function getTeamTeamKeySocialMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['social_media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeySocialMediaQueryKey>
  >({
    queryKey: getTeamTeamKeySocialMediaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .social_media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeySocialMediaQueryKey>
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
      ...getTeamTeamKeySocialMediaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeySocialMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['social_media']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeySocialMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['social_media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeySocialMediaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamTeamKeyYearsParticipatedQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{team_key}/years_participated', params] as const
}

export function getTeamTeamKeyYearsParticipatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['years_participated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamKeyYearsParticipatedQueryKey>
  >({
    queryKey: getTeamTeamKeyYearsParticipatedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .years_participated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyYearsParticipatedQueryKey>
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
      ...getTeamTeamKeyYearsParticipatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamTeamKeyYearsParticipated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['years_participated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamKeyYearsParticipatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['years_participated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamTeamKeyYearsParticipatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsPageNumQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{page_num}', params] as const
}

export function getTeamsPageNumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsPageNumQueryKey>
  >({
    queryKey: getTeamsPageNumQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsPageNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsPageNumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsPageNumQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsPageNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsPageNumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsPageNumQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsPageNumKeysQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{page_num}/keys', params] as const
}

export function getTeamsPageNumKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsPageNumKeysQueryKey>
  >({
    queryKey: getTeamsPageNumKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsPageNumKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsPageNumKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsPageNumKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsPageNumKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsPageNumKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsPageNumSimpleQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{page_num}/simple', params] as const
}

export function getTeamsPageNumSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsPageNumSimpleQueryKey>
  >({
    queryKey: getTeamsPageNumSimpleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsPageNumSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsPageNumSimpleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsPageNumSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsPageNumSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsPageNumSimpleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsYearPageNumQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
) {
  return ['teams', '/teams/{year}/{page_num}', params, params2] as const
}

export function getTeamsYearPageNumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsYearPageNumQueryKey>
  >({
    queryKey: getTeamsYearPageNumQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsYearPageNumQueryKey>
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
      ...getTeamsYearPageNumQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsYearPageNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsYearPageNumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsYearPageNumQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsYearPageNumKeysQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
) {
  return ['teams', '/teams/{year}/{page_num}/keys', params, params2] as const
}

export function getTeamsYearPageNumKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsYearPageNumKeysQueryKey>
  >({
    queryKey: getTeamsYearPageNumKeysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)(params2)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsYearPageNumKeysQueryKey>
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
      ...getTeamsYearPageNumKeysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsYearPageNumKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsYearPageNumKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsYearPageNumKeysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsYearPageNumSimpleQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
) {
  return ['teams', '/teams/{year}/{page_num}/simple', params, params2] as const
}

export function getTeamsYearPageNumSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsYearPageNumSimpleQueryKey>
  >({
    queryKey: getTeamsYearPageNumSimpleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)(params2)
        .simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsYearPageNumSimpleQueryKey>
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
      ...getTeamsYearPageNumSimpleQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsYearPageNumSimple<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsYearPageNumSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['simple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsYearPageNumSimpleQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
