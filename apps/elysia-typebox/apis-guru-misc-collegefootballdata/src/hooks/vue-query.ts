import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getCalendarQueryOptions(options: Parameters<typeof client.calendar.get>[0]) {
  return {
    queryKey: getCalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendar.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calendar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
          ReturnType<typeof getCalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendar.get({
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

export function getCoachesQueryKey(options?: Parameters<typeof client.coaches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['coaches', '/coaches', keyArgs] as const
}

export function getCoachesQueryOptions(options?: Parameters<typeof client.coaches.get>[0]) {
  return {
    queryKey: getCoachesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.coaches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCoaches<
  TData = Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coaches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
          ReturnType<typeof getCoachesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.coaches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCoachesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.coaches.get({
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

export function getConferencesQueryKey() {
  return ['conferences', '/conferences'] as const
}

export function getConferencesQueryOptions(options?: Parameters<typeof client.conferences.get>[0]) {
  return {
    queryKey: getConferencesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConferences<
  TData = Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
          ReturnType<typeof getConferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConferencesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conferences.get({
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

export function getDraftPicksQueryKey(options?: Parameters<typeof client.draft.picks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['draft', '/draft/picks', keyArgs] as const
}

export function getDraftPicksQueryOptions(options?: Parameters<typeof client.draft.picks.get>[0]) {
  return {
    queryKey: getDraftPicksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.draft.picks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDraftPicks<
  TData = Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.picks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
          ReturnType<typeof getDraftPicksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.picks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDraftPicksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.draft.picks.get({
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

export function getDraftPositionsQueryKey() {
  return ['draft', '/draft/positions'] as const
}

export function getDraftPositionsQueryOptions(
  options?: Parameters<typeof client.draft.positions.get>[0],
) {
  return {
    queryKey: getDraftPositionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.draft.positions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDraftPositions<
  TData = Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.positions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
          ReturnType<typeof getDraftPositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDraftPositionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.draft.positions.get({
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

export function getDraftTeamsQueryKey() {
  return ['draft', '/draft/teams'] as const
}

export function getDraftTeamsQueryOptions(options?: Parameters<typeof client.draft.teams.get>[0]) {
  return {
    queryKey: getDraftTeamsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.draft.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDraftTeams<
  TData = Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getDraftTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDraftTeamsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.draft.teams.get({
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

export function getDrivesQueryKey(options: Parameters<typeof client.drives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drives', '/drives', keyArgs] as const
}

export function getDrivesQueryOptions(options: Parameters<typeof client.drives.get>[0]) {
  return {
    queryKey: getDrivesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.drives.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDrives<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
          ReturnType<typeof getDrivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.drives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDrivesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.drives.get({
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

export function getGameBoxAdvancedQueryKey(
  options: Parameters<typeof client.game.box.advanced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['game', '/game/box/advanced', keyArgs] as const
}

export function getGameBoxAdvancedQueryOptions(
  options: Parameters<typeof client.game.box.advanced.get>[0],
) {
  return {
    queryKey: getGameBoxAdvancedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.game.box.advanced.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGameBoxAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.game.box.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.game.box.advanced.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.game.box.advanced.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.game.box.advanced.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGameBoxAdvancedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.game.box.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGameBoxAdvancedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.game.box.advanced.get({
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

export function getGamesQueryKey(options: Parameters<typeof client.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games', keyArgs] as const
}

export function getGamesQueryOptions(options: Parameters<typeof client.games.get>[0]) {
  return {
    queryKey: getGamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGames<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.get({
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

export function getGamesMediaQueryKey(options: Parameters<typeof client.games.media.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/media', keyArgs] as const
}

export function getGamesMediaQueryOptions(options: Parameters<typeof client.games.media.get>[0]) {
  return {
    queryKey: getGamesMediaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.media.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesMedia<
  TData = Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.media.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesMediaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.media.get({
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

export function getGamesPlayersQueryKey(options: Parameters<typeof client.games.players.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/players', keyArgs] as const
}

export function getGamesPlayersQueryOptions(
  options: Parameters<typeof client.games.players.get>[0],
) {
  return {
    queryKey: getGamesPlayersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.players.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.players.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesPlayersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.players.get({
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

export function getGamesTeamsQueryKey(options: Parameters<typeof client.games.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/teams', keyArgs] as const
}

export function getGamesTeamsQueryOptions(options: Parameters<typeof client.games.teams.get>[0]) {
  return {
    queryKey: getGamesTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.teams.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesTeams<
  TData = Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.teams.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.teams.get({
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

export function getGamesWeatherQueryKey(options?: Parameters<typeof client.games.weather.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/weather', keyArgs] as const
}

export function getGamesWeatherQueryOptions(
  options?: Parameters<typeof client.games.weather.get>[0],
) {
  return {
    queryKey: getGamesWeatherQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.weather.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesWeather<
  TData = Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.weather.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesWeatherQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.weather.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesWeatherQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.weather.get({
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

export function getLinesQueryKey(options?: Parameters<typeof client.lines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lines', '/lines', keyArgs] as const
}

export function getLinesQueryOptions(options?: Parameters<typeof client.lines.get>[0]) {
  return {
    queryKey: getLinesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLines<
  TData = Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
          ReturnType<typeof getLinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lines.get({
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

export function getLivePlaysQueryKey(options: Parameters<typeof client.live.plays.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['live', '/live/plays', keyArgs] as const
}

export function getLivePlaysQueryOptions(options: Parameters<typeof client.live.plays.get>[0]) {
  return {
    queryKey: getLivePlaysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.live.plays.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLivePlays<
  TData = Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.plays.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
          ReturnType<typeof getLivePlaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.live.plays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLivePlaysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.live.plays.get({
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

export function getMetricsWpQueryKey(options: Parameters<typeof client.metrics.wp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/wp', keyArgs] as const
}

export function getMetricsWpQueryOptions(options: Parameters<typeof client.metrics.wp.get>[0]) {
  return {
    queryKey: getMetricsWpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.wp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWp<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsWpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.wp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsWpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.wp.get({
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

export function getMetricsWpPregameQueryKey(
  options?: Parameters<typeof client.metrics.wp.pregame.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/wp/pregame', keyArgs] as const
}

export function getMetricsWpPregameQueryOptions(
  options?: Parameters<typeof client.metrics.wp.pregame.get>[0],
) {
  return {
    queryKey: getMetricsWpPregameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.wp.pregame.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWpPregame<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsWpPregameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.wp.pregame.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsWpPregameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.wp.pregame.get({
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

export function getPlayStatTypesQueryKey() {
  return ['play', '/play/stat/types'] as const
}

export function getPlayStatTypesQueryOptions(
  options?: Parameters<typeof client.play.stat.types.get>[0],
) {
  return {
    queryKey: getPlayStatTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.play.stat.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayStatTypes<
  TData = Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stat.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayStatTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.stat.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayStatTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.play.stat.types.get({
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

export function getPlayStatsQueryKey(options?: Parameters<typeof client.play.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['play', '/play/stats', keyArgs] as const
}

export function getPlayStatsQueryOptions(options?: Parameters<typeof client.play.stats.get>[0]) {
  return {
    queryKey: getPlayStatsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.play.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayStats<
  TData = Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayStatsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.play.stats.get({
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

export function getPlayTypesQueryKey() {
  return ['play', '/play/types'] as const
}

export function getPlayTypesQueryOptions(options?: Parameters<typeof client.play.types.get>[0]) {
  return {
    queryKey: getPlayTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.play.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayTypes<
  TData = Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.play.types.get({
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

export function getPlayerPortalQueryKey(options: Parameters<typeof client.player.portal.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player/portal', keyArgs] as const
}

export function getPlayerPortalQueryOptions(
  options: Parameters<typeof client.player.portal.get>[0],
) {
  return {
    queryKey: getPlayerPortalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.player.portal.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayerPortal<
  TData = Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.portal.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayerPortalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.portal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayerPortalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.player.portal.get({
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

export function getPlayerReturningQueryKey(
  options?: Parameters<typeof client.player.returning.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player/returning', keyArgs] as const
}

export function getPlayerReturningQueryOptions(
  options?: Parameters<typeof client.player.returning.get>[0],
) {
  return {
    queryKey: getPlayerReturningQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.player.returning.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayerReturning<
  TData = Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.returning.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayerReturningQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.player.returning.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayerReturningQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.player.returning.get({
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

export function getPlayerSearchQueryKey(options: Parameters<typeof client.player.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player/search', keyArgs] as const
}

export function getPlayerSearchQueryOptions(
  options: Parameters<typeof client.player.search.get>[0],
) {
  return {
    queryKey: getPlayerSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.player.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayerSearch<
  TData = Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayerSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayerSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.player.search.get({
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

export function getPlayerUsageQueryKey(options: Parameters<typeof client.player.usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player/usage', keyArgs] as const
}

export function getPlayerUsageQueryOptions(options: Parameters<typeof client.player.usage.get>[0]) {
  return {
    queryKey: getPlayerUsageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.player.usage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayerUsage<
  TData = Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayerUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayerUsageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.player.usage.get({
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

export function getPlaysQueryKey(options: Parameters<typeof client.plays.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plays', '/plays', keyArgs] as const
}

export function getPlaysQueryOptions(options: Parameters<typeof client.plays.get>[0]) {
  return {
    queryKey: getPlaysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plays.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlays<
  TData = Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plays.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
          ReturnType<typeof getPlaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlaysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plays.get({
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

export function getPpaGamesQueryKey(options: Parameters<typeof client.ppa.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/games', keyArgs] as const
}

export function getPpaGamesQueryOptions(options: Parameters<typeof client.ppa.games.get>[0]) {
  return {
    queryKey: getPpaGamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ppa.games.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePpaGames<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.games.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
          ReturnType<typeof getPpaGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppa.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPpaGamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ppa.games.get({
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

export function getPpaPlayersGamesQueryKey(
  options?: Parameters<typeof client.ppa.players.games.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/players/games', keyArgs] as const
}

export function getPpaPlayersGamesQueryOptions(
  options?: Parameters<typeof client.ppa.players.games.get>[0],
) {
  return {
    queryKey: getPpaPlayersGamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ppa.players.games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePpaPlayersGames<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.games.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ppa.players.games.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ppa.players.games.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPpaPlayersGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.players.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPpaPlayersGamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ppa.players.games.get({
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

export function getPpaPlayersSeasonQueryKey(
  options?: Parameters<typeof client.ppa.players.season.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/players/season', keyArgs] as const
}

export function getPpaPlayersSeasonQueryOptions(
  options?: Parameters<typeof client.ppa.players.season.get>[0],
) {
  return {
    queryKey: getPpaPlayersSeasonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ppa.players.season.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePpaPlayersSeason<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.season.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ppa.players.season.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ppa.players.season.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPpaPlayersSeasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.players.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPpaPlayersSeasonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ppa.players.season.get({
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

export function getPpaPredictedQueryKey(options: Parameters<typeof client.ppa.predicted.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/predicted', keyArgs] as const
}

export function getPpaPredictedQueryOptions(
  options: Parameters<typeof client.ppa.predicted.get>[0],
) {
  return {
    queryKey: getPpaPredictedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ppa.predicted.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePpaPredicted<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.predicted.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
          ReturnType<typeof getPpaPredictedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppa.predicted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPpaPredictedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ppa.predicted.get({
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

export function getPpaTeamsQueryKey(options?: Parameters<typeof client.ppa.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppa', '/ppa/teams', keyArgs] as const
}

export function getPpaTeamsQueryOptions(options?: Parameters<typeof client.ppa.teams.get>[0]) {
  return {
    queryKey: getPpaTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ppa.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePpaTeams<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getPpaTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPpaTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ppa.teams.get({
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

export function getRankingsQueryKey(options: Parameters<typeof client.rankings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rankings', '/rankings', keyArgs] as const
}

export function getRankingsQueryOptions(options: Parameters<typeof client.rankings.get>[0]) {
  return {
    queryKey: getRankingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rankings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRankings<
  TData = Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rankings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
          ReturnType<typeof getRankingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rankings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRankingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rankings.get({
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

export function getRatingsEloQueryKey(options?: Parameters<typeof client.ratings.elo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ratings', '/ratings/elo', keyArgs] as const
}

export function getRatingsEloQueryOptions(options?: Parameters<typeof client.ratings.elo.get>[0]) {
  return {
    queryKey: getRatingsEloQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ratings.elo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRatingsElo<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.elo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
          ReturnType<typeof getRatingsEloQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.elo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRatingsEloQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ratings.elo.get({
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

export function getRatingsSpQueryKey(options?: Parameters<typeof client.ratings.sp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ratings', '/ratings/sp', keyArgs] as const
}

export function getRatingsSpQueryOptions(options?: Parameters<typeof client.ratings.sp.get>[0]) {
  return {
    queryKey: getRatingsSpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ratings.sp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRatingsSp<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
          ReturnType<typeof getRatingsSpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.sp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRatingsSpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ratings.sp.get({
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

export function getRatingsSpConferencesQueryKey(
  options?: Parameters<typeof client.ratings.sp.conferences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ratings', '/ratings/sp/conferences', keyArgs] as const
}

export function getRatingsSpConferencesQueryOptions(
  options?: Parameters<typeof client.ratings.sp.conferences.get>[0],
) {
  return {
    queryKey: getRatingsSpConferencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ratings.sp.conferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRatingsSpConferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRatingsSpConferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.sp.conferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRatingsSpConferencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ratings.sp.conferences.get({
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

export function getRatingsSrsQueryKey(options?: Parameters<typeof client.ratings.srs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ratings', '/ratings/srs', keyArgs] as const
}

export function getRatingsSrsQueryOptions(options?: Parameters<typeof client.ratings.srs.get>[0]) {
  return {
    queryKey: getRatingsSrsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ratings.srs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRatingsSrs<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.srs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
          ReturnType<typeof getRatingsSrsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.srs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRatingsSrsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ratings.srs.get({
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

export function getRecordsQueryKey(options?: Parameters<typeof client.records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records', keyArgs] as const
}

export function getRecordsQueryOptions(options?: Parameters<typeof client.records.get>[0]) {
  return {
    queryKey: getRecordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecords<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
          ReturnType<typeof getRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.records.get({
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

export function getRecruitingGroupsQueryKey(
  options?: Parameters<typeof client.recruiting.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recruiting', '/recruiting/groups', keyArgs] as const
}

export function getRecruitingGroupsQueryOptions(
  options?: Parameters<typeof client.recruiting.groups.get>[0],
) {
  return {
    queryKey: getRecruitingGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recruiting.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecruitingGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recruiting.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recruiting.groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecruitingGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecruitingGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recruiting.groups.get({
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

export function getRecruitingPlayersQueryKey(
  options?: Parameters<typeof client.recruiting.players.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recruiting', '/recruiting/players', keyArgs] as const
}

export function getRecruitingPlayersQueryOptions(
  options?: Parameters<typeof client.recruiting.players.get>[0],
) {
  return {
    queryKey: getRecruitingPlayersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recruiting.players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecruitingPlayers<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.players.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recruiting.players.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recruiting.players.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecruitingPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecruitingPlayersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recruiting.players.get({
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

export function getRecruitingTeamsQueryKey(
  options?: Parameters<typeof client.recruiting.teams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recruiting', '/recruiting/teams', keyArgs] as const
}

export function getRecruitingTeamsQueryOptions(
  options?: Parameters<typeof client.recruiting.teams.get>[0],
) {
  return {
    queryKey: getRecruitingTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recruiting.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecruitingTeams<
  TData = Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getRecruitingTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecruitingTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recruiting.teams.get({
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

export function getRosterQueryKey(options?: Parameters<typeof client.roster.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roster', '/roster', keyArgs] as const
}

export function getRosterQueryOptions(options?: Parameters<typeof client.roster.get>[0]) {
  return {
    queryKey: getRosterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoster<
  TData = Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
          ReturnType<typeof getRosterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRosterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roster.get({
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

export function getScoreboardQueryKey(options?: Parameters<typeof client.scoreboard.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scoreboard', '/scoreboard', keyArgs] as const
}

export function getScoreboardQueryOptions(options?: Parameters<typeof client.scoreboard.get>[0]) {
  return {
    queryKey: getScoreboardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scoreboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScoreboard<
  TData = Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scoreboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
          ReturnType<typeof getScoreboardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scoreboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScoreboardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scoreboard.get({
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

export function getStatsCategoriesQueryKey() {
  return ['stats', '/stats/categories'] as const
}

export function getStatsCategoriesQueryOptions(
  options?: Parameters<typeof client.stats.categories.get>[0],
) {
  return {
    queryKey: getStatsCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsCategories<
  TData = Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.categories.get({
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

export function getStatsGameAdvancedQueryKey(
  options?: Parameters<typeof client.stats.game.advanced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/game/advanced', keyArgs] as const
}

export function getStatsGameAdvancedQueryOptions(
  options?: Parameters<typeof client.stats.game.advanced.get>[0],
) {
  return {
    queryKey: getStatsGameAdvancedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.game.advanced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsGameAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.game.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsGameAdvancedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.game.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsGameAdvancedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.game.advanced.get({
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

export function getStatsPlayerSeasonQueryKey(
  options: Parameters<typeof client.stats.player.season.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/player/season', keyArgs] as const
}

export function getStatsPlayerSeasonQueryOptions(
  options: Parameters<typeof client.stats.player.season.get>[0],
) {
  return {
    queryKey: getStatsPlayerSeasonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.player.season.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsPlayerSeason<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.player.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.player.season.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.player.season.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.player.season.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsPlayerSeasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.player.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsPlayerSeasonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.player.season.get({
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

export function getStatsSeasonQueryKey(options?: Parameters<typeof client.stats.season.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/season', keyArgs] as const
}

export function getStatsSeasonQueryOptions(
  options?: Parameters<typeof client.stats.season.get>[0],
) {
  return {
    queryKey: getStatsSeasonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.season.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsSeason<
  TData = Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsSeasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsSeasonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.season.get({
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

export function getStatsSeasonAdvancedQueryKey(
  options?: Parameters<typeof client.stats.season.advanced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/season/advanced', keyArgs] as const
}

export function getStatsSeasonAdvancedQueryOptions(
  options?: Parameters<typeof client.stats.season.advanced.get>[0],
) {
  return {
    queryKey: getStatsSeasonAdvancedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.season.advanced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsSeasonAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsSeasonAdvancedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.season.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsSeasonAdvancedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.season.advanced.get({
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

export function getTalentQueryKey(options?: Parameters<typeof client.talent.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['talent', '/talent', keyArgs] as const
}

export function getTalentQueryOptions(options?: Parameters<typeof client.talent.get>[0]) {
  return {
    queryKey: getTalentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.talent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTalent<
  TData = Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.talent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
          ReturnType<typeof getTalentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.talent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTalentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.talent.get({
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

export function getTeamsQueryKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function getTeamsQueryOptions(options?: Parameters<typeof client.teams.get>[0]) {
  return {
    queryKey: getTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.get({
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

export function getTeamsFbsQueryKey(options?: Parameters<typeof client.teams.fbs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/fbs', keyArgs] as const
}

export function getTeamsFbsQueryOptions(options?: Parameters<typeof client.teams.fbs.get>[0]) {
  return {
    queryKey: getTeamsFbsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.fbs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsFbs<
  TData = Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.fbs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamsFbsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.fbs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsFbsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.fbs.get({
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

export function getTeamsMatchupQueryKey(options: Parameters<typeof client.teams.matchup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/matchup', keyArgs] as const
}

export function getTeamsMatchupQueryOptions(
  options: Parameters<typeof client.teams.matchup.get>[0],
) {
  return {
    queryKey: getTeamsMatchupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.matchup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsMatchup<
  TData = Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.matchup.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamsMatchupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.teams.matchup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsMatchupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.matchup.get({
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

export function getVenuesQueryKey() {
  return ['venues', '/venues'] as const
}

export function getVenuesQueryOptions(options?: Parameters<typeof client.venues.get>[0]) {
  return {
    queryKey: getVenuesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.venues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVenues<
  TData = Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.venues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
          ReturnType<typeof getVenuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.venues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVenuesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.venues.get({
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
