import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCalendarKey() {
  return ['calendar'] as const
}

export function getCoachesKey() {
  return ['coaches'] as const
}

export function getConferencesKey() {
  return ['conferences'] as const
}

export function getDraftKey() {
  return ['draft'] as const
}

export function getDrivesKey() {
  return ['drives'] as const
}

export function getGameKey() {
  return ['game'] as const
}

export function getGamesKey() {
  return ['games'] as const
}

export function getLinesKey() {
  return ['lines'] as const
}

export function getLiveKey() {
  return ['live'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getPlayKey() {
  return ['play'] as const
}

export function getPlayerKey() {
  return ['player'] as const
}

export function getPlaysKey() {
  return ['plays'] as const
}

export function getPpaKey() {
  return ['ppa'] as const
}

export function getRankingsKey() {
  return ['rankings'] as const
}

export function getRatingsKey() {
  return ['ratings'] as const
}

export function getRecordsKey() {
  return ['records'] as const
}

export function getRecruitingKey() {
  return ['recruiting'] as const
}

export function getRosterKey() {
  return ['roster'] as const
}

export function getScoreboardKey() {
  return ['scoreboard'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getTalentKey() {
  return ['talent'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getVenuesKey() {
  return ['venues'] as const
}

export function getCalendarQueryKey(options: Parameters<typeof client.calendar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendar', '/calendar', keyArgs] as const
}

export function getCalendarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calendar.get>>['error'], null>,
>(options: Parameters<typeof client.calendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarQueryKey>
  >({
    queryKey: getCalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendar.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calendar.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.calendar.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCalendarQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCoachesQueryKey(options?: Parameters<typeof client.coaches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['coaches', '/coaches', keyArgs] as const
}

export function getCoachesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coaches.get>>['error'], null>,
>(options?: Parameters<typeof client.coaches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCoachesQueryKey>
  >({
    queryKey: getCoachesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.coaches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCoaches<
  TData = Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coaches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCoachesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.coaches.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCoachesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConferencesQueryKey() {
  return ['conferences', '/conferences'] as const
}

export function getConferencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(options?: Parameters<typeof client.conferences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConferencesQueryKey>
  >({
    queryKey: getConferencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConferences<
  TData = Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conferences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConferencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDraftPicksQueryKey(options?: Parameters<typeof client.draft.picks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['draft', '/draft/picks', keyArgs] as const
}

export function getDraftPicksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.picks.get>>['error'], null>,
>(options?: Parameters<typeof client.draft.picks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDraftPicksQueryKey>
  >({
    queryKey: getDraftPicksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.draft.picks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDraftPicks<
  TData = Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.picks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDraftPicksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.picks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDraftPicksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDraftPositionsQueryKey() {
  return ['draft', '/draft/positions'] as const
}

export function getDraftPositionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.positions.get>>['error'], null>,
>(options?: Parameters<typeof client.draft.positions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDraftPositionsQueryKey>
  >({
    queryKey: getDraftPositionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.draft.positions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDraftPositions<
  TData = Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.positions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDraftPositionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.positions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDraftPositionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDraftTeamsQueryKey() {
  return ['draft', '/draft/teams'] as const
}

export function getDraftTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.draft.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDraftTeamsQueryKey>
  >({
    queryKey: getDraftTeamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.draft.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDraftTeams<
  TData = Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.teams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDraftTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.teams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDraftTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDrivesQueryKey(options: Parameters<typeof client.drives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drives', '/drives', keyArgs] as const
}

export function getDrivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(options: Parameters<typeof client.drives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDrivesQueryKey>
  >({
    queryKey: getDrivesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.drives.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDrives<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDrivesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.drives.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDrivesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGameBoxAdvancedQueryKey(
  options: Parameters<typeof client.game.box.advanced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['game', '/game/box/advanced', keyArgs] as const
}

export function getGameBoxAdvancedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.game.box.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.game.box.advanced.get>>['error'], null>,
>(options: Parameters<typeof client.game.box.advanced.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.game.box.advanced.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGameBoxAdvancedQueryKey>
  >({
    queryKey: getGameBoxAdvancedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.game.box.advanced.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGameBoxAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.game.box.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.game.box.advanced.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.game.box.advanced.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGameBoxAdvancedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.game.box.advanced.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGameBoxAdvancedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesQueryKey(options: Parameters<typeof client.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games', keyArgs] as const
}

export function getGamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(options: Parameters<typeof client.games.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesQueryKey>
  >({
    queryKey: getGamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGames<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesMediaQueryKey(options: Parameters<typeof client.games.media.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/media', keyArgs] as const
}

export function getGamesMediaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.media.get>>['error'], null>,
>(options: Parameters<typeof client.games.media.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesMediaQueryKey>
  >({
    queryKey: getGamesMediaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.media.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesMedia<
  TData = Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.media.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGamesMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.media.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGamesMediaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesPlayersQueryKey(options: Parameters<typeof client.games.players.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/players', keyArgs] as const
}

export function getGamesPlayersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.players.get>>['error'], null>,
>(options: Parameters<typeof client.games.players.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesPlayersQueryKey>
  >({
    queryKey: getGamesPlayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.players.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.players.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGamesPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.players.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGamesPlayersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesTeamsQueryKey(options: Parameters<typeof client.games.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/teams', keyArgs] as const
}

export function getGamesTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.teams.get>>['error'], null>,
>(options: Parameters<typeof client.games.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesTeamsQueryKey>
  >({
    queryKey: getGamesTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.teams.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesTeams<
  TData = Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.teams.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGamesTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.teams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGamesTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesWeatherQueryKey(options?: Parameters<typeof client.games.weather.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/weather', keyArgs] as const
}

export function getGamesWeatherQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.weather.get>>['error'], null>,
>(options?: Parameters<typeof client.games.weather.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesWeatherQueryKey>
  >({
    queryKey: getGamesWeatherQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.weather.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesWeather<
  TData = Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.weather.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGamesWeatherQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.weather.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesWeatherQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLinesQueryKey(options?: Parameters<typeof client.lines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lines', '/lines', keyArgs] as const
}

export function getLinesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(options?: Parameters<typeof client.lines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinesQueryKey>
  >({
    queryKey: getLinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLines<
  TData = Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLinesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lines.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLinesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLivePlaysQueryKey(options: Parameters<typeof client.live.plays.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['live', '/live/plays', keyArgs] as const
}

export function getLivePlaysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.plays.get>>['error'], null>,
>(options: Parameters<typeof client.live.plays.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLivePlaysQueryKey>
  >({
    queryKey: getLivePlaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.live.plays.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLivePlays<
  TData = Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.plays.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLivePlaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.live.plays.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLivePlaysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsWpQueryKey(options: Parameters<typeof client.metrics.wp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/wp', keyArgs] as const
}

export function getMetricsWpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.wp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsWpQueryKey>
  >({
    queryKey: getMetricsWpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.wp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsWp<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsWpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.wp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsWpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsWpPregameQueryKey(
  options?: Parameters<typeof client.metrics.wp.pregame.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/wp/pregame', keyArgs] as const
}

export function getMetricsWpPregameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.wp.pregame.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsWpPregameQueryKey>
  >({
    queryKey: getMetricsWpPregameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.wp.pregame.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsWpPregame<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsWpPregameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.wp.pregame.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsWpPregameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlayStatTypesQueryKey() {
  return ['play', '/play/stat/types'] as const
}

export function getPlayStatTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stat.types.get>>['error'], null>,
>(options?: Parameters<typeof client.play.stat.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayStatTypesQueryKey>
  >({
    queryKey: getPlayStatTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.play.stat.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlayStatTypes<
  TData = Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stat.types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayStatTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.stat.types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlayStatTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlayStatsQueryKey(options?: Parameters<typeof client.play.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['play', '/play/stats', keyArgs] as const
}

export function getPlayStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.play.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayStatsQueryKey>
  >({
    queryKey: getPlayStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.play.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlayStats<
  TData = Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.stats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlayStatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlayTypesQueryKey() {
  return ['play', '/play/types'] as const
}

export function getPlayTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.types.get>>['error'], null>,
>(options?: Parameters<typeof client.play.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayTypesQueryKey>
  >({
    queryKey: getPlayTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.play.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlayTypes<
  TData = Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlayTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlayerPortalQueryKey(options: Parameters<typeof client.player.portal.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player/portal', keyArgs] as const
}

export function getPlayerPortalQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.portal.get>>['error'], null>,
>(options: Parameters<typeof client.player.portal.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayerPortalQueryKey>
  >({
    queryKey: getPlayerPortalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.player.portal.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlayerPortal<
  TData = Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.portal.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayerPortalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.portal.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlayerPortalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlayerReturningQueryKey(
  options?: Parameters<typeof client.player.returning.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player/returning', keyArgs] as const
}

export function getPlayerReturningQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.returning.get>>['error'], null>,
>(options?: Parameters<typeof client.player.returning.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayerReturningQueryKey>
  >({
    queryKey: getPlayerReturningQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.player.returning.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlayerReturning<
  TData = Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.returning.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayerReturningQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.player.returning.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlayerReturningQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlayerSearchQueryKey(options: Parameters<typeof client.player.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player/search', keyArgs] as const
}

export function getPlayerSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.search.get>>['error'], null>,
>(options: Parameters<typeof client.player.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayerSearchQueryKey>
  >({
    queryKey: getPlayerSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.player.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlayerSearch<
  TData = Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayerSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlayerSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlayerUsageQueryKey(options: Parameters<typeof client.player.usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player/usage', keyArgs] as const
}

export function getPlayerUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.usage.get>>['error'], null>,
>(options: Parameters<typeof client.player.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayerUsageQueryKey>
  >({
    queryKey: getPlayerUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.player.usage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlayerUsage<
  TData = Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.usage.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayerUsageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.usage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlayerUsageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlaysQueryKey(options: Parameters<typeof client.plays.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plays', '/plays', keyArgs] as const
}

export function getPlaysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plays.get>>['error'], null>,
>(options: Parameters<typeof client.plays.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaysQueryKey>
  >({
    queryKey: getPlaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plays.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlays<
  TData = Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plays.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plays.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlaysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPpaGamesQueryKey(options: Parameters<typeof client.ppa.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/games', keyArgs] as const
}

export function getPpaGamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.games.get>>['error'], null>,
>(options: Parameters<typeof client.ppa.games.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPpaGamesQueryKey>
  >({
    queryKey: getPpaGamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ppa.games.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPpaGames<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.games.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPpaGamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppa.games.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPpaGamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPpaPlayersGamesQueryKey(
  options?: Parameters<typeof client.ppa.players.games.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/players/games', keyArgs] as const
}

export function getPpaPlayersGamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.games.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.games.get>>['error'], null>,
>(options?: Parameters<typeof client.ppa.players.games.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ppa.players.games.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPpaPlayersGamesQueryKey>
  >({
    queryKey: getPpaPlayersGamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ppa.players.games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPpaPlayersGames<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.games.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.games.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ppa.players.games.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPpaPlayersGamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.players.games.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPpaPlayersGamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPpaPlayersSeasonQueryKey(
  options?: Parameters<typeof client.ppa.players.season.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/players/season', keyArgs] as const
}

export function getPpaPlayersSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.season.get>>['error'], null>,
>(options?: Parameters<typeof client.ppa.players.season.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ppa.players.season.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPpaPlayersSeasonQueryKey>
  >({
    queryKey: getPpaPlayersSeasonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ppa.players.season.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPpaPlayersSeason<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.season.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ppa.players.season.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPpaPlayersSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.players.season.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPpaPlayersSeasonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPpaPredictedQueryKey(options: Parameters<typeof client.ppa.predicted.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/predicted', keyArgs] as const
}

export function getPpaPredictedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.predicted.get>>['error'], null>,
>(options: Parameters<typeof client.ppa.predicted.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPpaPredictedQueryKey>
  >({
    queryKey: getPpaPredictedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ppa.predicted.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPpaPredicted<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.predicted.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPpaPredictedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppa.predicted.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPpaPredictedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPpaTeamsQueryKey(options?: Parameters<typeof client.ppa.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/teams', keyArgs] as const
}

export function getPpaTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.ppa.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPpaTeamsQueryKey>
  >({
    queryKey: getPpaTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ppa.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPpaTeams<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.teams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPpaTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.teams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPpaTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRankingsQueryKey(options: Parameters<typeof client.rankings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rankings', '/rankings', keyArgs] as const
}

export function getRankingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rankings.get>>['error'], null>,
>(options: Parameters<typeof client.rankings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRankingsQueryKey>
  >({
    queryKey: getRankingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rankings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRankings<
  TData = Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rankings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRankingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rankings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRankingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRatingsEloQueryKey(options?: Parameters<typeof client.ratings.elo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ratings', '/ratings/elo', keyArgs] as const
}

export function getRatingsEloQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.elo.get>>['error'], null>,
>(options?: Parameters<typeof client.ratings.elo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRatingsEloQueryKey>
  >({
    queryKey: getRatingsEloQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ratings.elo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRatingsElo<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.elo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRatingsEloQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.elo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRatingsEloQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRatingsSpQueryKey(options?: Parameters<typeof client.ratings.sp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ratings', '/ratings/sp', keyArgs] as const
}

export function getRatingsSpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.get>>['error'], null>,
>(options?: Parameters<typeof client.ratings.sp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRatingsSpQueryKey>
  >({
    queryKey: getRatingsSpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ratings.sp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRatingsSp<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRatingsSpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.sp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRatingsSpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRatingsSpConferencesQueryKey(
  options?: Parameters<typeof client.ratings.sp.conferences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ratings', '/ratings/sp/conferences', keyArgs] as const
}

export function getRatingsSpConferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>['error'], null>,
>(options?: Parameters<typeof client.ratings.sp.conferences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRatingsSpConferencesQueryKey>
  >({
    queryKey: getRatingsSpConferencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ratings.sp.conferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRatingsSpConferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRatingsSpConferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.sp.conferences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRatingsSpConferencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRatingsSrsQueryKey(options?: Parameters<typeof client.ratings.srs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ratings', '/ratings/srs', keyArgs] as const
}

export function getRatingsSrsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.srs.get>>['error'], null>,
>(options?: Parameters<typeof client.ratings.srs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRatingsSrsQueryKey>
  >({
    queryKey: getRatingsSrsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ratings.srs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRatingsSrs<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.srs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRatingsSrsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.srs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRatingsSrsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecordsQueryKey(options?: Parameters<typeof client.records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records', keyArgs] as const
}

export function getRecordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(options?: Parameters<typeof client.records.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordsQueryKey>
  >({
    queryKey: getRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecords<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.records.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecordsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecruitingGroupsQueryKey(
  options?: Parameters<typeof client.recruiting.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recruiting', '/recruiting/groups', keyArgs] as const
}

export function getRecruitingGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.recruiting.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recruiting.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecruitingGroupsQueryKey>
  >({
    queryKey: getRecruitingGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recruiting.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecruitingGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recruiting.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecruitingGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecruitingGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecruitingPlayersQueryKey(
  options?: Parameters<typeof client.recruiting.players.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recruiting', '/recruiting/players', keyArgs] as const
}

export function getRecruitingPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.players.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.players.get>>['error'], null>,
>(options?: Parameters<typeof client.recruiting.players.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recruiting.players.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecruitingPlayersQueryKey>
  >({
    queryKey: getRecruitingPlayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recruiting.players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecruitingPlayers<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.players.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.players.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recruiting.players.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecruitingPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.players.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecruitingPlayersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecruitingTeamsQueryKey(
  options?: Parameters<typeof client.recruiting.teams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recruiting', '/recruiting/teams', keyArgs] as const
}

export function getRecruitingTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.recruiting.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecruitingTeamsQueryKey>
  >({
    queryKey: getRecruitingTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recruiting.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecruitingTeams<
  TData = Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.teams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRecruitingTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.teams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecruitingTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRosterQueryKey(options?: Parameters<typeof client.roster.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roster', '/roster', keyArgs] as const
}

export function getRosterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roster.get>>['error'], null>,
>(options?: Parameters<typeof client.roster.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRosterQueryKey>
  >({
    queryKey: getRosterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.roster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoster<
  TData = Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roster.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRosterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roster.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRosterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getScoreboardQueryKey(options?: Parameters<typeof client.scoreboard.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scoreboard', '/scoreboard', keyArgs] as const
}

export function getScoreboardQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scoreboard.get>>['error'], null>,
>(options?: Parameters<typeof client.scoreboard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScoreboardQueryKey>
  >({
    queryKey: getScoreboardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scoreboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createScoreboard<
  TData = Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scoreboard.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getScoreboardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scoreboard.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScoreboardQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatsCategoriesQueryKey() {
  return ['stats', '/stats/categories'] as const
}

export function getStatsCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCategoriesQueryKey>
  >({
    queryKey: getStatsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatsCategories<
  TData = Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatsGameAdvancedQueryKey(
  options?: Parameters<typeof client.stats.game.advanced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/game/advanced', keyArgs] as const
}

export function getStatsGameAdvancedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.game.advanced.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.game.advanced.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.game.advanced.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsGameAdvancedQueryKey>
  >({
    queryKey: getStatsGameAdvancedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.game.advanced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatsGameAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.game.advanced.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsGameAdvancedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.game.advanced.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsGameAdvancedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatsPlayerSeasonQueryKey(
  options: Parameters<typeof client.stats.player.season.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/player/season', keyArgs] as const
}

export function getStatsPlayerSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.player.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.player.season.get>>['error'], null>,
>(options: Parameters<typeof client.stats.player.season.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.player.season.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsPlayerSeasonQueryKey>
  >({
    queryKey: getStatsPlayerSeasonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.player.season.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatsPlayerSeason<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.player.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.player.season.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.player.season.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsPlayerSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.player.season.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStatsPlayerSeasonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatsSeasonQueryKey(options?: Parameters<typeof client.stats.season.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/season', keyArgs] as const
}

export function getStatsSeasonQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.season.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsSeasonQueryKey>
  >({
    queryKey: getStatsSeasonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.season.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatsSeason<
  TData = Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.season.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsSeasonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatsSeasonAdvancedQueryKey(
  options?: Parameters<typeof client.stats.season.advanced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/season/advanced', keyArgs] as const
}

export function getStatsSeasonAdvancedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.advanced.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.season.advanced.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.season.advanced.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsSeasonAdvancedQueryKey>
  >({
    queryKey: getStatsSeasonAdvancedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.season.advanced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatsSeasonAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.advanced.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsSeasonAdvancedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.season.advanced.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsSeasonAdvancedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTalentQueryKey(options?: Parameters<typeof client.talent.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['talent', '/talent', keyArgs] as const
}

export function getTalentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.talent.get>>['error'], null>,
>(options?: Parameters<typeof client.talent.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTalentQueryKey>
  >({
    queryKey: getTalentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.talent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTalent<
  TData = Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.talent.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTalentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.talent.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTalentQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTeamsQueryKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function getTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsQueryKey>
  >({
    queryKey: getTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTeamsFbsQueryKey(options?: Parameters<typeof client.teams.fbs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/fbs', keyArgs] as const
}

export function getTeamsFbsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.fbs.get>>['error'], null>,
>(options?: Parameters<typeof client.teams.fbs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsFbsQueryKey>
  >({
    queryKey: getTeamsFbsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.fbs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsFbs<
  TData = Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.fbs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsFbsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.fbs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsFbsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTeamsMatchupQueryKey(options: Parameters<typeof client.teams.matchup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/matchup', keyArgs] as const
}

export function getTeamsMatchupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.matchup.get>>['error'], null>,
>(options: Parameters<typeof client.teams.matchup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsMatchupQueryKey>
  >({
    queryKey: getTeamsMatchupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.matchup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsMatchup<
  TData = Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.matchup.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsMatchupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.teams.matchup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTeamsMatchupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVenuesQueryKey() {
  return ['venues', '/venues'] as const
}

export function getVenuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.venues.get>>['error'], null>,
>(options?: Parameters<typeof client.venues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVenuesQueryKey>
  >({
    queryKey: getVenuesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.venues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVenues<
  TData = Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.venues.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVenuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.venues.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVenuesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
