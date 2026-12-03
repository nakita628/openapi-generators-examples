import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createAdditions<
  TData = Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.additions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdditionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.additions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdditionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChangesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChangesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeletions<
  TData = Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deletions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDeletionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deletions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeletionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIncidentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIncidentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLeagues<
  TData = Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.leagues.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.leagues.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLeaguesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLeaguesLeagueIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLeaguesLeagueIdOrSlugMatches<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matches']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLeaguesLeagueIdOrSlugMatchesPast<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesPastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matches']['past']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugMatchesPastQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLeaguesLeagueIdOrSlugMatchesRunning<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesRunningQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matches']['running']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugMatchesRunningQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLeaguesLeagueIdOrSlugMatchesUpcoming<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugMatchesUpcomingQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createLeaguesLeagueIdOrSlugSeries<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdOrSlugSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['series']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugSeriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLeaguesLeagueIdOrSlugTournaments<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdOrSlugTournamentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['tournaments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdOrSlugTournamentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLives<
  TData = Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lives.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLivesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lives.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLivesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMatches<
  TData = Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMatchesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMatchesPast<
  TData = Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.past.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMatchesPastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.past.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMatchesPastQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMatchesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.running.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMatchesRunningQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.running.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMatchesRunningQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMatchesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMatchesUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.upcoming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMatchesUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMatchesMatchIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.matches>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMatchesMatchIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.matches>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMatchesMatchIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMatchesMatchIdOrSlugOpponents<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMatchesMatchIdOrSlugOpponentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.matches>['opponents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMatchesMatchIdOrSlugOpponentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.players.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlayersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPlayersPlayerIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersPlayerIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersPlayerIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPlayersPlayerIdOrSlugMatches<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersPlayerIdOrSlugMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersPlayerIdOrSlugMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSeriesPast<
  TData = Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.past.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesPastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.past.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesPastQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSeriesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.running.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesRunningQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.running.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesRunningQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSeriesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.upcoming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSeriesSerieIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesSerieIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSeriesSerieIdOrSlugMatches<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesSerieIdOrSlugMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['matches']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSeriesSerieIdOrSlugMatchesPast<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesSerieIdOrSlugMatchesPastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['matches']['past']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugMatchesPastQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSeriesSerieIdOrSlugMatchesRunning<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesSerieIdOrSlugMatchesRunningQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['matches']['running']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugMatchesRunningQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSeriesSerieIdOrSlugMatchesUpcoming<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesSerieIdOrSlugMatchesUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['matches']['upcoming']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugMatchesUpcomingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSeriesSerieIdOrSlugPlayers<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesSerieIdOrSlugPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['players']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugPlayersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSeriesSerieIdOrSlugTournaments<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesSerieIdOrSlugTournamentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['tournaments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesSerieIdOrSlugTournamentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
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

export function createTeamsTeamIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsTeamIdOrSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTeamsTeamIdOrSlugLeagues<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdOrSlugLeaguesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['leagues']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdOrSlugLeaguesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTeamsTeamIdOrSlugMatches<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdOrSlugMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdOrSlugMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTeamsTeamIdOrSlugSeries<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdOrSlugSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['series']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdOrSlugSeriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTeamsTeamIdOrSlugTournaments<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdOrSlugTournamentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['tournaments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdOrSlugTournamentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTournaments<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTournamentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTournamentsPast<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.past.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsPastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.past.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTournamentsPastQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTournamentsRunning<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.running.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.running.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.tournaments.running.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsRunningQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.running.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTournamentsRunningQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTournamentsUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.upcoming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTournamentsUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTournamentsTournamentIdOrSlug<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsTournamentIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTournamentsTournamentIdOrSlugBrackets<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsTournamentIdOrSlugBracketsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['brackets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugBracketsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createTournamentsTournamentIdOrSlugMatches<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsTournamentIdOrSlugMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['matches']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugMatchesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createTournamentsTournamentIdOrSlugPlayers<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsTournamentIdOrSlugPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['players']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugPlayersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createTournamentsTournamentIdOrSlugRosters<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsTournamentIdOrSlugRostersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['rosters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugRostersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createTournamentsTournamentIdOrSlugStandings<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsTournamentIdOrSlugStandingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['standings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugStandingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createTournamentsTournamentIdOrSlugTeams<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTournamentsTournamentIdOrSlugTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tournaments>['teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTournamentsTournamentIdOrSlugTeamsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createVideogames<
  TData = Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videogames.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVideogamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videogames.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVideogamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createVideogamesVideogameIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.videogames>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideogamesVideogameIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createVideogamesVideogameIdOrSlugLeagues<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideogamesVideogameIdOrSlugLeaguesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['leagues']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugLeaguesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createVideogamesVideogameIdOrSlugSeries<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideogamesVideogameIdOrSlugSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['series']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugSeriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createVideogamesVideogameIdOrSlugTournaments<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideogamesVideogameIdOrSlugTournamentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['tournaments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugTournamentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createVideogamesVideogameIdOrSlugVersions<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideogamesVideogameIdOrSlugVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videogames>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideogamesVideogameIdOrSlugVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
