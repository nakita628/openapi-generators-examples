import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calendar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calendar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useCoaches<
  TData = Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coaches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCoachesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.coaches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCoachesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCoaches<
  TData = Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coaches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.coaches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCoachesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.coaches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCoachesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useConferences<
  TData = Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConferences<
  TData = Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDraftPicks<
  TData = Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.picks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDraftPicksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.picks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDraftPicksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDraftPicks<
  TData = Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.picks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.draft.picks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDraftPicksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.picks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDraftPicksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDraftPositions<
  TData = Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.positions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDraftPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDraftPositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDraftPositions<
  TData = Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.positions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.draft.positions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDraftPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDraftPositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDraftTeams<
  TData = Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDraftTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDraftTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDraftTeams<
  TData = Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.draft.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDraftTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDraftTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDrives<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDrivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.drives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDrivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDrives<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDrivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.drives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDrivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGameBoxAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.game.box.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.game.box.advanced.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.game.box.advanced.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGameBoxAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.game.box.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGameBoxAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGameBoxAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.game.box.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.game.box.advanced.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.game.box.advanced.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGameBoxAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.game.box.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGameBoxAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGames<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGames<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGamesMedia<
  TData = Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.media.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGamesMediaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesMedia<
  TData = Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.media.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.media.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGamesMediaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGamesPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.players.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGamesPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.players.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGamesPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGamesTeams<
  TData = Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.teams.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGamesTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesTeams<
  TData = Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.teams.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGamesTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGamesWeather<
  TData = Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.weather.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesWeatherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.weather.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesWeatherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesWeather<
  TData = Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.weather.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.weather.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesWeatherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.weather.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesWeatherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLines<
  TData = Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLines<
  TData = Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLivePlays<
  TData = Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.plays.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLivePlaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.live.plays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLivePlaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLivePlays<
  TData = Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.plays.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.live.plays.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLivePlaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.live.plays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLivePlaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMetricsWp<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.wp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMetricsWpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsWp<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.wp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.wp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMetricsWpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMetricsWpPregame<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWpPregameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.wp.pregame.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsWpPregameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsWpPregame<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.wp.pregame.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWpPregameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.wp.pregame.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsWpPregameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayStatTypes<
  TData = Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stat.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayStatTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.stat.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlayStatTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayStatTypes<
  TData = Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stat.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.play.stat.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayStatTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.stat.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlayStatTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayStats<
  TData = Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlayStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayStats<
  TData = Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.play.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlayStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayTypes<
  TData = Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlayTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayTypes<
  TData = Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.play.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.play.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.play.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlayTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayerPortal<
  TData = Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.portal.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayerPortalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.portal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlayerPortalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayerPortal<
  TData = Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.portal.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.player.portal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayerPortalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.portal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlayerPortalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayerReturning<
  TData = Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.returning.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayerReturningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.player.returning.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlayerReturningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayerReturning<
  TData = Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.returning.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.player.returning.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayerReturningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.player.returning.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlayerReturningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayerSearch<
  TData = Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayerSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlayerSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayerSearch<
  TData = Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.player.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayerSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlayerSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayerUsage<
  TData = Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayerUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlayerUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayerUsage<
  TData = Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.player.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayerUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlayerUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlays<
  TData = Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plays.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlays<
  TData = Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plays.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plays.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePpaGames<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.games.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppa.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPpaGamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePpaGames<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.games.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppa.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPpaGamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePpaPlayersGames<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.games.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.players.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaPlayersGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.players.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPpaPlayersGamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePpaPlayersGames<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.games.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.players.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaPlayersGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.players.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPpaPlayersGamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePpaPlayersSeason<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.season.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.players.season.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaPlayersSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.players.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPpaPlayersSeasonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePpaPlayersSeason<
  TData = Extract<
    Awaited<ReturnType<typeof client.ppa.players.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.players.season.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.players.season.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaPlayersSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.players.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPpaPlayersSeasonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePpaPredicted<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.predicted.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaPredictedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppa.predicted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPpaPredictedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePpaPredicted<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.predicted.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.predicted.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaPredictedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppa.predicted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPpaPredictedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePpaTeams<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPpaTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePpaTeams<
  TData = Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppa.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppa.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpaTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ppa.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPpaTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRankings<
  TData = Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rankings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRankingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rankings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRankingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRankings<
  TData = Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rankings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rankings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRankingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rankings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRankingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRatingsElo<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.elo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRatingsEloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.elo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRatingsEloQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRatingsElo<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.elo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ratings.elo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRatingsEloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.elo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRatingsEloQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRatingsSp<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRatingsSpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.sp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRatingsSpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRatingsSp<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ratings.sp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRatingsSpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.sp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRatingsSpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRatingsSpConferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRatingsSpConferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.sp.conferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRatingsSpConferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRatingsSpConferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ratings.sp.conferences.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRatingsSpConferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.sp.conferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRatingsSpConferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRatingsSrs<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.srs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRatingsSrsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.srs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRatingsSrsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRatingsSrs<
  TData = Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ratings.srs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ratings.srs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRatingsSrsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ratings.srs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRatingsSrsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRecords<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecords<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRecruitingGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recruiting.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecruitingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecruitingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecruitingGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recruiting.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecruitingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecruitingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRecruitingPlayers<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.players.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recruiting.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecruitingPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecruitingPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecruitingPlayers<
  TData = Extract<
    Awaited<ReturnType<typeof client.recruiting.players.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recruiting.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecruitingPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecruitingPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRecruitingTeams<
  TData = Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecruitingTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecruitingTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecruitingTeams<
  TData = Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recruiting.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recruiting.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecruitingTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recruiting.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecruitingTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRoster<
  TData = Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRosterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRosterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoster<
  TData = Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRosterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRosterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useScoreboard<
  TData = Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scoreboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScoreboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scoreboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScoreboardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScoreboard<
  TData = Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scoreboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scoreboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScoreboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scoreboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScoreboardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStatsCategories<
  TData = Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsCategories<
  TData = Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStatsGameAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.game.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsGameAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.game.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsGameAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsGameAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.game.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.game.advanced.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsGameAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.game.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsGameAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStatsPlayerSeason<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.player.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.player.season.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.player.season.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsPlayerSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.player.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatsPlayerSeasonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsPlayerSeason<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.player.season.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.player.season.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.player.season.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsPlayerSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.player.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatsPlayerSeasonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStatsSeason<
  TData = Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsSeasonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsSeason<
  TData = Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.season.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsSeasonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStatsSeasonAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsSeasonAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.season.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsSeasonAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsSeasonAdvanced<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.season.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.season.advanced.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsSeasonAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.season.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsSeasonAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTalent<
  TData = Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.talent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTalentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.talent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTalentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTalent<
  TData = Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.talent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.talent.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTalentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.talent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTalentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTeamsFbs<
  TData = Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.fbs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsFbsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.fbs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsFbsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsFbs<
  TData = Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.fbs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.fbs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsFbsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.fbs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsFbsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTeamsMatchup<
  TData = Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.matchup.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsMatchupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.teams.matchup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTeamsMatchupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsMatchup<
  TData = Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.matchup.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.matchup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsMatchupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.teams.matchup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTeamsMatchupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useVenues<
  TData = Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.venues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVenuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.venues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVenuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVenues<
  TData = Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.venues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.venues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVenuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.venues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVenuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
