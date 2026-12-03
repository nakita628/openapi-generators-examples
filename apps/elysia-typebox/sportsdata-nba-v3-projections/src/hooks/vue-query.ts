import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatDepthChartsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/DepthCharts', toValue(params)] as const
}

export function getFormatDepthChartsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['DepthCharts']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatDepthChartsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).DepthCharts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatDepthCharts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatDepthChartsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['DepthCharts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatDepthChartsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).DepthCharts.get({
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

export function getFormatDfsSlatesByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0]>,
) {
  return [
    '{format}',
    '/{format}/DfsSlatesByDate/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatDfsSlatesByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatDfsSlatesByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .DfsSlatesByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatDfsSlatesByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatDfsSlatesByDateDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatDfsSlatesByDateDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .DfsSlatesByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatInjuredPlayersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/InjuredPlayers', toValue(params)] as const
}

export function getFormatInjuredPlayersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['InjuredPlayers']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatInjuredPlayersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).InjuredPlayers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatInjuredPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatInjuredPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['InjuredPlayers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatInjuredPlayersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).InjuredPlayers.get({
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

export function getFormatPlayerGameProjectionStatsByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerGameProjectionStatsByDate/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatPlayerGameProjectionStatsByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatPlayerGameProjectionStatsByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerGameProjectionStatsByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerGameProjectionStatsByDateDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerGameProjectionStatsByDateDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerGameProjectionStatsByDateDateQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerGameProjectionStatsByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerGameProjectionStatsByPlayerDatePlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerGameProjectionStatsByPlayerDatePlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerGameProjectionStatsByPlayerDatePlayeridQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerGameProjectionStatsByPlayer(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerGameProjectionStatsByPlayerDatePlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerGameProjectionStatsByPlayerDatePlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerGameProjectionStatsByPlayerDatePlayeridQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerGameProjectionStatsByPlayer(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonProjectionStatsSeasonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonProjectionStats/{season}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatPlayerSeasonProjectionStatsSeasonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatPlayerSeasonProjectionStatsSeasonQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonProjectionStats(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonProjectionStatsSeason<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonProjectionStatsSeasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatPlayerSeasonProjectionStatsSeasonQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonProjectionStats(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonProjectionStatsByPlayer/{season}/{playerid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonProjectionStatsByPlayer(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonProjectionStatsByPlayer(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonProjectionStatsByTeam/{season}/{team}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonProjectionStatsByTeam(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonProjectionStatsByTeamSeasonTeam<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonProjectionStatsByTeam(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatStartingLineupsByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['StartingLineupsByDate']>[0]>,
) {
  return [
    '{format}',
    '/{format}/StartingLineupsByDate/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatStartingLineupsByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['StartingLineupsByDate']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatStartingLineupsByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .StartingLineupsByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatStartingLineupsByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['StartingLineupsByDate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatStartingLineupsByDateDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatStartingLineupsByDateDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .StartingLineupsByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
