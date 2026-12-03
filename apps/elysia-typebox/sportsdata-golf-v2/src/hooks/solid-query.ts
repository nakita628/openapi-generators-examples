import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatCurrentSeasonQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/CurrentSeason', params] as const
}

export function getFormatCurrentSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['CurrentSeason']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatCurrentSeasonQueryKey>
  >({
    queryKey: getFormatCurrentSeasonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).CurrentSeason.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatCurrentSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatCurrentSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['CurrentSeason']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatCurrentSeasonQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatDfsSlatesByTournamentTournamentidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByTournament']>[0],
) {
  return ['{format}', '/{format}/DfsSlatesByTournament/{tournamentid}', params, params2] as const
}

export function getFormatDfsSlatesByTournamentTournamentidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByTournament']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByTournament']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByTournament']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByTournament']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByTournament']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatDfsSlatesByTournamentTournamentidQueryKey>
  >({
    queryKey: getFormatDfsSlatesByTournamentTournamentidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .DfsSlatesByTournament(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatDfsSlatesByTournamentTournamentid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByTournament']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByTournament']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['DfsSlatesByTournament']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByTournament']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatDfsSlatesByTournamentTournamentidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByTournament']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatDfsSlatesByTournamentTournamentidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatInjuriesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Injuries', params] as const
}

export function getFormatInjuriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Injuries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Injuries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Injuries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Injuries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatInjuriesQueryKey>
  >({
    queryKey: getFormatInjuriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Injuries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatInjuries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Injuries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Injuries']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Injuries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatInjuriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Injuries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatInjuriesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatInjuriesByHistoricalQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/InjuriesByHistorical', params] as const
}

export function getFormatInjuriesByHistoricalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['InjuriesByHistorical']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['InjuriesByHistorical']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['InjuriesByHistorical']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['InjuriesByHistorical']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatInjuriesByHistoricalQueryKey>
  >({
    queryKey: getFormatInjuriesByHistoricalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).InjuriesByHistorical.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatInjuriesByHistorical<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['InjuriesByHistorical']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['InjuriesByHistorical']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['InjuriesByHistorical']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatInjuriesByHistoricalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['InjuriesByHistorical']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatInjuriesByHistoricalQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatLeaderboardTournamentidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Leaderboard']>[0],
) {
  return ['{format}', '/{format}/Leaderboard/{tournamentid}', params, params2] as const
}

export function getFormatLeaderboardTournamentidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Leaderboard']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Leaderboard']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Leaderboard']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Leaderboard']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Leaderboard']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatLeaderboardTournamentidQueryKey>
  >({
    queryKey: getFormatLeaderboardTournamentidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Leaderboard(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatLeaderboardTournamentid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Leaderboard']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Leaderboard']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Leaderboard']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Leaderboard']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatLeaderboardTournamentidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Leaderboard']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatLeaderboardTournamentidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatNewsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/News', params] as const
}

export function getFormatNewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['News']['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormatNewsQueryKey>
  >({
    queryKey: getFormatNewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).News.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatNewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['News']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatNewsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatNewsByDateDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByDate']>[0],
) {
  return ['{format}', '/{format}/NewsByDate/{date}', params, params2] as const
}

export function getFormatNewsByDateDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByDate']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatNewsByDateDateQueryKey>
  >({
    queryKey: getFormatNewsByDateDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .NewsByDate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatNewsByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['NewsByDate']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatNewsByDateDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatNewsByDateDateQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatNewsByPlayerIDPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByPlayerID']>[0],
) {
  return ['{format}', '/{format}/NewsByPlayerID/{playerid}', params, params2] as const
}

export function getFormatNewsByPlayerIDPlayeridQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByPlayerID']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatNewsByPlayerIDPlayeridQueryKey>
  >({
    queryKey: getFormatNewsByPlayerIDPlayeridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .NewsByPlayerID(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatNewsByPlayerIDPlayerid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['NewsByPlayerID']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatNewsByPlayerIDPlayeridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatNewsByPlayerIDPlayeridQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Player']>[0],
) {
  return ['{format}', '/{format}/Player/{playerid}', params, params2] as const
}

export function getFormatPlayerPlayeridQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Player']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Player']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerPlayeridQueryKey>
  >({
    queryKey: getFormatPlayerPlayeridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Player(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerPlayerid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Player']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerPlayeridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Player']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerPlayeridQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerSeasonStatsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0],
) {
  return ['{format}', '/{format}/PlayerSeasonStats/{season}', params, params2] as const
}

export function getFormatPlayerSeasonStatsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerSeasonStatsSeasonQueryKey>
  >({
    queryKey: getFormatPlayerSeasonStatsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerSeasonStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerSeasonStatsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerSeasonStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerSeasonStatsSeasonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerTournamentProjectionStatsTournamentidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerTournamentProjectionStats']>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerTournamentProjectionStats/{tournamentid}',
    params,
    params2,
  ] as const
}

export function getFormatPlayerTournamentProjectionStatsTournamentidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentProjectionStats']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentProjectionStats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerTournamentProjectionStats']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerTournamentProjectionStats']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentProjectionStats']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerTournamentProjectionStatsTournamentidQueryKey>
  >({
    queryKey: getFormatPlayerTournamentProjectionStatsTournamentidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerTournamentProjectionStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerTournamentProjectionStatsTournamentid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentProjectionStats']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentProjectionStats']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerTournamentProjectionStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerTournamentProjectionStats']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerTournamentProjectionStatsTournamentidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerTournamentProjectionStats']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerTournamentProjectionStatsTournamentidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerTournamentStatsByPlayer/{tournamentid}/{playerid}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridQueryKey>
  >({
    queryKey: getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerTournamentStatsByPlayer(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerTournamentStatsByPlayerTournamentidPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerTournamentStatsByPlayer']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayersQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Players', params] as const
}

export function getFormatPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Players']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayersQueryKey>
  >({
    queryKey: getFormatPlayersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Players']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatPlayersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatTournamentsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Tournaments', params] as const
}

export function getFormatTournamentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Tournaments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Tournaments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Tournaments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTournamentsQueryKey>
  >({
    queryKey: getFormatTournamentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Tournaments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatTournaments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Tournaments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatTournamentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Tournaments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatTournamentsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatTournamentsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Tournaments']>[0],
) {
  return ['{format}', '/{format}/Tournaments/{season}', params, params2] as const
}

export function getFormatTournamentsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Tournaments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Tournaments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Tournaments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Tournaments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Tournaments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTournamentsSeasonQueryKey>
  >({
    queryKey: getFormatTournamentsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Tournaments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatTournamentsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Tournaments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Tournaments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Tournaments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Tournaments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatTournamentsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Tournaments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatTournamentsSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}
