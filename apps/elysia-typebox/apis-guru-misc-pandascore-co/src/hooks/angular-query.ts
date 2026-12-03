import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAdditionsKey() {
  return ['additions'] as const
}

export function getChangesKey() {
  return ['changes'] as const
}

export function getDeletionsKey() {
  return ['deletions'] as const
}

export function getIncidentsKey() {
  return ['incidents'] as const
}

export function getLeaguesKey() {
  return ['leagues'] as const
}

export function getLivesKey() {
  return ['lives'] as const
}

export function getMatchesKey() {
  return ['matches'] as const
}

export function getPlayersKey() {
  return ['players'] as const
}

export function getSeriesKey() {
  return ['series'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTournamentsKey() {
  return ['tournaments'] as const
}

export function getVideogamesKey() {
  return ['videogames'] as const
}

export function getAdditionsQueryKey(options?: Parameters<typeof client.additions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['additions', '/additions', keyArgs] as const
}

export function getAdditionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.additions.get>>['error'], null>,
>(options?: Parameters<typeof client.additions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdditionsQueryKey>
  >({
    queryKey: getAdditionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.additions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdditions<
  TData = Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.additions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.additions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdditionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChangesQueryKey(options?: Parameters<typeof client.changes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changes', '/changes', keyArgs] as const
}

export function getChangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(options?: Parameters<typeof client.changes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChangesQueryKey>
  >({
    queryKey: getChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChangesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeletionsQueryKey(options?: Parameters<typeof client.deletions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deletions', '/deletions', keyArgs] as const
}

export function getDeletionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deletions.get>>['error'], null>,
>(options?: Parameters<typeof client.deletions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeletionsQueryKey>
  >({
    queryKey: getDeletionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deletions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDeletions<
  TData = Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deletions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeletionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deletions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeletionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getIncidentsQueryKey(options?: Parameters<typeof client.incidents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['incidents', '/incidents', keyArgs] as const
}

export function getIncidentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(options?: Parameters<typeof client.incidents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIncidentsQueryKey>
  >({
    queryKey: getIncidentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.incidents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncidentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIncidentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getLeaguesQueryKey(options?: Parameters<typeof client.leagues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues', keyArgs] as const
}

export function getLeaguesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.leagues.get>>['error'], null>,
>(options?: Parameters<typeof client.leagues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesQueryKey>
  >({
    queryKey: getLeaguesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.leagues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLeagues<
  TData = Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.leagues.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.leagues.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLeaguesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getLeaguesLeagueIdOrSlugQueryKey(params: Parameters<typeof client.leagues>[0]) {
  return ['leagues', '/leagues/{league_id_or_slug}', params] as const
}

export function getLeaguesLeagueIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdOrSlugQueryKey>
  >({
    queryKey: getLeaguesLeagueIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLeaguesLeagueIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getLeaguesLeagueIdOrSlugMatchesQueryKey(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/matches', params, keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesQueryKey>
  >({
    queryKey: getLeaguesLeagueIdOrSlugMatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLeaguesLeagueIdOrSlugMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getLeaguesLeagueIdOrSlugMatchesPastQueryKey(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['past']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/matches/past', params, keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugMatchesPastQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['past']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesPastQueryKey>
  >({
    queryKey: getLeaguesLeagueIdOrSlugMatchesPastQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .matches.past.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLeaguesLeagueIdOrSlugMatchesPast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matches']['past']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugMatchesPastQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getLeaguesLeagueIdOrSlugMatchesRunningQueryKey(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['running']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/matches/running', params, keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugMatchesRunningQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['running']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesRunningQueryKey>
  >({
    queryKey: getLeaguesLeagueIdOrSlugMatchesRunningQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .matches.running.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLeaguesLeagueIdOrSlugMatchesRunning<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matches']['running']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugMatchesRunningQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/matches/upcoming', params, keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugMatchesUpcomingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey>
  >({
    queryKey: getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .matches.upcoming.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLeaguesLeagueIdOrSlugMatchesUpcoming<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugMatchesUpcomingQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getLeaguesLeagueIdOrSlugSeriesQueryKey(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/series', params, keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdOrSlugSeriesQueryKey>
  >({
    queryKey: getLeaguesLeagueIdOrSlugSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLeaguesLeagueIdOrSlugSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdOrSlugSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['series']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugSeriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getLeaguesLeagueIdOrSlugTournamentsQueryKey(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['tournaments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/tournaments', params, keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugTournamentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['tournaments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdOrSlugTournamentsQueryKey>
  >({
    queryKey: getLeaguesLeagueIdOrSlugTournamentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .tournaments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLeaguesLeagueIdOrSlugTournaments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdOrSlugTournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['tournaments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugTournamentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getLivesQueryKey(options?: Parameters<typeof client.lives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lives', '/lives', keyArgs] as const
}

export function getLivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lives.get>>['error'], null>,
>(options?: Parameters<typeof client.lives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLivesQueryKey>
  >({
    queryKey: getLivesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLives<
  TData = Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lives.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lives.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLivesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMatchesQueryKey(options?: Parameters<typeof client.matches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matches', '/matches', keyArgs] as const
}

export function getMatchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.get>>['error'], null>,
>(options?: Parameters<typeof client.matches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMatchesQueryKey>
  >({
    queryKey: getMatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.matches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMatches<
  TData = Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMatchesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMatchesPastQueryKey(options?: Parameters<typeof client.matches.past.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matches', '/matches/past', keyArgs] as const
}

export function getMatchesPastQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.past.get>>['error'], null>,
>(options?: Parameters<typeof client.matches.past.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMatchesPastQueryKey>
  >({
    queryKey: getMatchesPastQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.matches.past.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMatchesPast<
  TData = Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.past.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.past.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMatchesPastQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMatchesRunningQueryKey(
  options?: Parameters<typeof client.matches.running.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matches', '/matches/running', keyArgs] as const
}

export function getMatchesRunningQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.running.get>>['error'], null>,
>(options?: Parameters<typeof client.matches.running.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMatchesRunningQueryKey>
  >({
    queryKey: getMatchesRunningQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.matches.running.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMatchesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.running.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.running.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMatchesRunningQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMatchesUpcomingQueryKey(
  options?: Parameters<typeof client.matches.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matches', '/matches/upcoming', keyArgs] as const
}

export function getMatchesUpcomingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.upcoming.get>>['error'], null>,
>(options?: Parameters<typeof client.matches.upcoming.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMatchesUpcomingQueryKey>
  >({
    queryKey: getMatchesUpcomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.matches.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMatchesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.upcoming.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMatchesUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMatchesMatchIdOrSlugQueryKey(params: Parameters<typeof client.matches>[0]) {
  return ['matches', '/matches/{match_id_or_slug}', params] as const
}

export function getMatchesMatchIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.matches>[0],
  options?: Parameters<ReturnType<typeof client.matches>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMatchesMatchIdOrSlugQueryKey>
  >({
    queryKey: getMatchesMatchIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .matches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMatchesMatchIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.matches>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesMatchIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.matches>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMatchesMatchIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMatchesMatchIdOrSlugOpponentsQueryKey(
  params: Parameters<typeof client.matches>[0],
) {
  return ['matches', '/matches/{match_id_or_slug}/opponents', params] as const
}

export function getMatchesMatchIdOrSlugOpponentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.matches>[0],
  options?: Parameters<ReturnType<typeof client.matches>['opponents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMatchesMatchIdOrSlugOpponentsQueryKey>
  >({
    queryKey: getMatchesMatchIdOrSlugOpponentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .matches(params)
        .opponents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMatchesMatchIdOrSlugOpponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.matches>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesMatchIdOrSlugOpponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.matches>['opponents']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMatchesMatchIdOrSlugOpponentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPlayersQueryKey(options?: Parameters<typeof client.players.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players', keyArgs] as const
}

export function getPlayersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(options?: Parameters<typeof client.players.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersQueryKey>
  >({
    queryKey: getPlayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.players.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlayersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPlayersPlayerIdOrSlugQueryKey(params: Parameters<typeof client.players>[0]) {
  return ['players', '/players/{player_id_or_slug}', params] as const
}

export function getPlayersPlayerIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersPlayerIdOrSlugQueryKey>
  >({
    queryKey: getPlayersPlayerIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPlayersPlayerIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersPlayerIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersPlayerIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPlayersPlayerIdOrSlugMatchesQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{player_id_or_slug}/matches', params, keyArgs] as const
}

export function getPlayersPlayerIdOrSlugMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersPlayerIdOrSlugMatchesQueryKey>
  >({
    queryKey: getPlayersPlayerIdOrSlugMatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPlayersPlayerIdOrSlugMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersPlayerIdOrSlugMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersPlayerIdOrSlugMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSeriesQueryKey(options?: Parameters<typeof client.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series', keyArgs] as const
}

export function getSeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(options?: Parameters<typeof client.series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesQueryKey>
  >({
    queryKey: getSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSeriesPastQueryKey(options?: Parameters<typeof client.series.past.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/past', keyArgs] as const
}

export function getSeriesPastQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.past.get>>['error'], null>,
>(options?: Parameters<typeof client.series.past.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesPastQueryKey>
  >({
    queryKey: getSeriesPastQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.series.past.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesPast<
  TData = Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.past.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.past.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesPastQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSeriesRunningQueryKey(
  options?: Parameters<typeof client.series.running.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/running', keyArgs] as const
}

export function getSeriesRunningQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.running.get>>['error'], null>,
>(options?: Parameters<typeof client.series.running.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesRunningQueryKey>
  >({
    queryKey: getSeriesRunningQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.series.running.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.running.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.running.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesRunningQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSeriesUpcomingQueryKey(
  options?: Parameters<typeof client.series.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/upcoming', keyArgs] as const
}

export function getSeriesUpcomingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.upcoming.get>>['error'], null>,
>(options?: Parameters<typeof client.series.upcoming.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesUpcomingQueryKey>
  >({
    queryKey: getSeriesUpcomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.series.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.upcoming.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSeriesSerieIdOrSlugQueryKey(params: Parameters<typeof client.series>[0]) {
  return ['series', '/series/{serie_id_or_slug}', params] as const
}

export function getSeriesSerieIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesSerieIdOrSlugQueryKey>
  >({
    queryKey: getSeriesSerieIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesSerieIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSeriesSerieIdOrSlugMatchesQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/matches', params, keyArgs] as const
}

export function getSeriesSerieIdOrSlugMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['matches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesSerieIdOrSlugMatchesQueryKey>
  >({
    queryKey: getSeriesSerieIdOrSlugMatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesSerieIdOrSlugMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieIdOrSlugMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['matches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSeriesSerieIdOrSlugMatchesPastQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['matches']['past']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/matches/past', params, keyArgs] as const
}

export function getSeriesSerieIdOrSlugMatchesPastQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['matches']['past']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesSerieIdOrSlugMatchesPastQueryKey>
  >({
    queryKey: getSeriesSerieIdOrSlugMatchesPastQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .matches.past.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesSerieIdOrSlugMatchesPast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieIdOrSlugMatchesPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['matches']['past']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugMatchesPastQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSeriesSerieIdOrSlugMatchesRunningQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['matches']['running']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/matches/running', params, keyArgs] as const
}

export function getSeriesSerieIdOrSlugMatchesRunningQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['matches']['running']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesSerieIdOrSlugMatchesRunningQueryKey>
  >({
    queryKey: getSeriesSerieIdOrSlugMatchesRunningQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .matches.running.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesSerieIdOrSlugMatchesRunning<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieIdOrSlugMatchesRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['matches']['running']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugMatchesRunningQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSeriesSerieIdOrSlugMatchesUpcomingQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['matches']['upcoming']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/matches/upcoming', params, keyArgs] as const
}

export function getSeriesSerieIdOrSlugMatchesUpcomingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['matches']['upcoming']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesSerieIdOrSlugMatchesUpcomingQueryKey>
  >({
    queryKey: getSeriesSerieIdOrSlugMatchesUpcomingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .matches.upcoming.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesSerieIdOrSlugMatchesUpcoming<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieIdOrSlugMatchesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['matches']['upcoming']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugMatchesUpcomingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSeriesSerieIdOrSlugPlayersQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['players']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/players', params, keyArgs] as const
}

export function getSeriesSerieIdOrSlugPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['players']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesSerieIdOrSlugPlayersQueryKey>
  >({
    queryKey: getSeriesSerieIdOrSlugPlayersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesSerieIdOrSlugPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieIdOrSlugPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['players']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugPlayersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getSeriesSerieIdOrSlugTournamentsQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['tournaments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/tournaments', params, keyArgs] as const
}

export function getSeriesSerieIdOrSlugTournamentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['tournaments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesSerieIdOrSlugTournamentsQueryKey>
  >({
    queryKey: getSeriesSerieIdOrSlugTournamentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .tournaments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSeriesSerieIdOrSlugTournaments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieIdOrSlugTournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['tournaments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugTournamentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTeamsTeamIdOrSlugQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_id_or_slug}', params] as const
}

export function getTeamsTeamIdOrSlugQueryOptions<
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
    ReturnType<typeof getTeamsTeamIdOrSlugQueryKey>
  >({
    queryKey: getTeamsTeamIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTeamsTeamIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsTeamIdOrSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getTeamsTeamIdOrSlugLeaguesQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['leagues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id_or_slug}/leagues', params, keyArgs] as const
}

export function getTeamsTeamIdOrSlugLeaguesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['leagues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdOrSlugLeaguesQueryKey>
  >({
    queryKey: getTeamsTeamIdOrSlugLeaguesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .leagues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTeamsTeamIdOrSlugLeagues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdOrSlugLeaguesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['leagues']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdOrSlugLeaguesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getTeamsTeamIdOrSlugMatchesQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id_or_slug}/matches', params, keyArgs] as const
}

export function getTeamsTeamIdOrSlugMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdOrSlugMatchesQueryKey>
  >({
    queryKey: getTeamsTeamIdOrSlugMatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTeamsTeamIdOrSlugMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdOrSlugMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdOrSlugMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getTeamsTeamIdOrSlugSeriesQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id_or_slug}/series', params, keyArgs] as const
}

export function getTeamsTeamIdOrSlugSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdOrSlugSeriesQueryKey>
  >({
    queryKey: getTeamsTeamIdOrSlugSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTeamsTeamIdOrSlugSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdOrSlugSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['series']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdOrSlugSeriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getTeamsTeamIdOrSlugTournamentsQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['tournaments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id_or_slug}/tournaments', params, keyArgs] as const
}

export function getTeamsTeamIdOrSlugTournamentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['tournaments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdOrSlugTournamentsQueryKey>
  >({
    queryKey: getTeamsTeamIdOrSlugTournamentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .tournaments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTeamsTeamIdOrSlugTournaments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdOrSlugTournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['tournaments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdOrSlugTournamentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getTournamentsQueryKey(options?: Parameters<typeof client.tournaments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments', keyArgs] as const
}

export function getTournamentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.get>>['error'], null>,
>(options?: Parameters<typeof client.tournaments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsQueryKey>
  >({
    queryKey: getTournamentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tournaments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTournaments<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTournamentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTournamentsPastQueryKey(
  options?: Parameters<typeof client.tournaments.past.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/past', keyArgs] as const
}

export function getTournamentsPastQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.past.get>>['error'], null>,
>(options?: Parameters<typeof client.tournaments.past.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsPastQueryKey>
  >({
    queryKey: getTournamentsPastQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tournaments.past.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsPast<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.past.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.past.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTournamentsPastQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTournamentsRunningQueryKey(
  options?: Parameters<typeof client.tournaments.running.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/running', keyArgs] as const
}

export function getTournamentsRunningQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.running.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.running.get>>['error'], null>,
>(options?: Parameters<typeof client.tournaments.running.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tournaments.running.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsRunningQueryKey>
  >({
    queryKey: getTournamentsRunningQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tournaments.running.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsRunning<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.running.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.running.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tournaments.running.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.running.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTournamentsRunningQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTournamentsUpcomingQueryKey(
  options?: Parameters<typeof client.tournaments.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/upcoming', keyArgs] as const
}

export function getTournamentsUpcomingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.upcoming.get>>['error'], null>,
>(options?: Parameters<typeof client.tournaments.upcoming.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tournaments.upcoming.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsUpcomingQueryKey>
  >({
    queryKey: getTournamentsUpcomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tournaments.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.upcoming.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTournamentsUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTournamentsTournamentIdOrSlugQueryKey(
  params: Parameters<typeof client.tournaments>[0],
) {
  return ['tournaments', '/tournaments/{tournament_id_or_slug}', params] as const
}

export function getTournamentsTournamentIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsTournamentIdOrSlugQueryKey>
  >({
    queryKey: getTournamentsTournamentIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tournaments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsTournamentIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tournaments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsTournamentIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getTournamentsTournamentIdOrSlugBracketsQueryKey(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['brackets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/{tournament_id_or_slug}/brackets', params, keyArgs] as const
}

export function getTournamentsTournamentIdOrSlugBracketsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['brackets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsTournamentIdOrSlugBracketsQueryKey>
  >({
    queryKey: getTournamentsTournamentIdOrSlugBracketsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tournaments(params)
        .brackets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsTournamentIdOrSlugBrackets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tournaments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsTournamentIdOrSlugBracketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['brackets']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugBracketsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTournamentsTournamentIdOrSlugMatchesQueryKey(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/{tournament_id_or_slug}/matches', params, keyArgs] as const
}

export function getTournamentsTournamentIdOrSlugMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['matches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsTournamentIdOrSlugMatchesQueryKey>
  >({
    queryKey: getTournamentsTournamentIdOrSlugMatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tournaments(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsTournamentIdOrSlugMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tournaments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsTournamentIdOrSlugMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['matches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugMatchesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTournamentsTournamentIdOrSlugPlayersQueryKey(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['players']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/{tournament_id_or_slug}/players', params, keyArgs] as const
}

export function getTournamentsTournamentIdOrSlugPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['players']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsTournamentIdOrSlugPlayersQueryKey>
  >({
    queryKey: getTournamentsTournamentIdOrSlugPlayersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tournaments(params)
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsTournamentIdOrSlugPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tournaments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsTournamentIdOrSlugPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['players']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugPlayersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTournamentsTournamentIdOrSlugRostersQueryKey(
  params: Parameters<typeof client.tournaments>[0],
) {
  return ['tournaments', '/tournaments/{tournament_id_or_slug}/rosters', params] as const
}

export function getTournamentsTournamentIdOrSlugRostersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['rosters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsTournamentIdOrSlugRostersQueryKey>
  >({
    queryKey: getTournamentsTournamentIdOrSlugRostersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tournaments(params)
        .rosters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsTournamentIdOrSlugRosters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tournaments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsTournamentIdOrSlugRostersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['rosters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugRostersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTournamentsTournamentIdOrSlugStandingsQueryKey(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['standings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/{tournament_id_or_slug}/standings', params, keyArgs] as const
}

export function getTournamentsTournamentIdOrSlugStandingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['standings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsTournamentIdOrSlugStandingsQueryKey>
  >({
    queryKey: getTournamentsTournamentIdOrSlugStandingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tournaments(params)
        .standings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsTournamentIdOrSlugStandings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tournaments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsTournamentIdOrSlugStandingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['standings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugStandingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTournamentsTournamentIdOrSlugTeamsQueryKey(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/{tournament_id_or_slug}/teams', params, keyArgs] as const
}

export function getTournamentsTournamentIdOrSlugTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.tournaments>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTournamentsTournamentIdOrSlugTeamsQueryKey>
  >({
    queryKey: getTournamentsTournamentIdOrSlugTeamsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tournaments(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTournamentsTournamentIdOrSlugTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tournaments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsTournamentIdOrSlugTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['teams']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugTeamsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getVideogamesQueryKey(options?: Parameters<typeof client.videogames.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videogames', '/videogames', keyArgs] as const
}

export function getVideogamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videogames.get>>['error'], null>,
>(options?: Parameters<typeof client.videogames.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVideogamesQueryKey>
  >({
    queryKey: getVideogamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.videogames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectVideogames<
  TData = Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videogames.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVideogamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videogames.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVideogamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getVideogamesVideogameIdOrSlugQueryKey(
  params: Parameters<typeof client.videogames>[0],
) {
  return ['videogames', '/videogames/{videogame_id_or_slug}', params] as const
}

export function getVideogamesVideogameIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideogamesVideogameIdOrSlugQueryKey>
  >({
    queryKey: getVideogamesVideogameIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videogames(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideogamesVideogameIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.videogames>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideogamesVideogameIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getVideogamesVideogameIdOrSlugLeaguesQueryKey(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['leagues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videogames', '/videogames/{videogame_id_or_slug}/leagues', params, keyArgs] as const
}

export function getVideogamesVideogameIdOrSlugLeaguesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['leagues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideogamesVideogameIdOrSlugLeaguesQueryKey>
  >({
    queryKey: getVideogamesVideogameIdOrSlugLeaguesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videogames(params)
        .leagues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideogamesVideogameIdOrSlugLeagues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videogames>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideogamesVideogameIdOrSlugLeaguesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['leagues']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugLeaguesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getVideogamesVideogameIdOrSlugSeriesQueryKey(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videogames', '/videogames/{videogame_id_or_slug}/series', params, keyArgs] as const
}

export function getVideogamesVideogameIdOrSlugSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideogamesVideogameIdOrSlugSeriesQueryKey>
  >({
    queryKey: getVideogamesVideogameIdOrSlugSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videogames(params)
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideogamesVideogameIdOrSlugSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videogames>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideogamesVideogameIdOrSlugSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['series']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugSeriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getVideogamesVideogameIdOrSlugTournamentsQueryKey(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['tournaments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videogames', '/videogames/{videogame_id_or_slug}/tournaments', params, keyArgs] as const
}

export function getVideogamesVideogameIdOrSlugTournamentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['tournaments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideogamesVideogameIdOrSlugTournamentsQueryKey>
  >({
    queryKey: getVideogamesVideogameIdOrSlugTournamentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videogames(params)
        .tournaments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideogamesVideogameIdOrSlugTournaments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videogames>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideogamesVideogameIdOrSlugTournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['tournaments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugTournamentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getVideogamesVideogameIdOrSlugVersionsQueryKey(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videogames', '/videogames/{videogame_id_or_slug}/versions', params, keyArgs] as const
}

export function getVideogamesVideogameIdOrSlugVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videogames>[0],
  options?: Parameters<ReturnType<typeof client.videogames>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideogamesVideogameIdOrSlugVersionsQueryKey>
  >({
    queryKey: getVideogamesVideogameIdOrSlugVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videogames(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideogamesVideogameIdOrSlugVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videogames>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideogamesVideogameIdOrSlugVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['versions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
