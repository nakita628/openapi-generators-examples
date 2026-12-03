import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useAdditions<
  TData = Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.additions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.additions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdditions<
  TData = Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.additions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.additions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeletions<
  TData = Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deletions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeletionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deletions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeletionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeletions<
  TData = Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deletions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeletionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deletions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeletionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncidentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIncidentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncidentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIncidentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLeagues<
  TData = Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.leagues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.leagues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLeaguesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLeagues<
  TData = Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.leagues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.leagues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLeaguesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLeaguesLeagueIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueIdOrSlugMatchesPast<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdOrSlugMatchesPastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdOrSlugMatchesPast<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdOrSlugMatchesPastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueIdOrSlugMatchesRunning<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdOrSlugMatchesRunningQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdOrSlugMatchesRunning<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdOrSlugMatchesRunningQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueIdOrSlugMatchesUpcoming<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdOrSlugMatchesUpcomingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdOrSlugMatchesUpcoming<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdOrSlugMatchesUpcomingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueIdOrSlugSeries<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdOrSlugSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdOrSlugSeries<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdOrSlugSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueIdOrSlugTournaments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdOrSlugTournamentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdOrSlugTournaments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdOrSlugTournamentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLives<
  TData = Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLives<
  TData = Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMatches<
  TData = Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMatches<
  TData = Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMatchesPast<
  TData = Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMatchesPastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMatchesPast<
  TData = Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMatchesPastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMatchesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.running.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.running.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMatchesRunningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMatchesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.running.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.running.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMatchesRunningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMatchesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMatchesUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMatchesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatchesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMatchesUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMatchesMatchIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.matches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMatchesMatchIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMatchesMatchIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.matches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMatchesMatchIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useMatchesMatchIdOrSlugOpponents<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMatchesMatchIdOrSlugOpponentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMatchesMatchIdOrSlugOpponents<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMatchesMatchIdOrSlugOpponentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayers<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayers<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayersPlayerIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.players>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersPlayerIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersPlayerIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.players>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersPlayerIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersPlayerIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersPlayerIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersPlayerIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersPlayerIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSeriesPast<
  TData = Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeriesPastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeriesPast<
  TData = Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeriesPastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSeriesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.running.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.running.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeriesRunningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeriesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.running.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesRunningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.running.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeriesRunningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSeriesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeriesUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeriesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeriesUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSeriesSerieIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSeriesSerieIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSeriesSerieIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSeriesSerieIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSeriesSerieIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSeriesSerieIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSeriesSerieIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSeriesSerieIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSeriesSerieIdOrSlugMatchesPast<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSeriesSerieIdOrSlugMatchesPastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSeriesSerieIdOrSlugMatchesPast<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSeriesSerieIdOrSlugMatchesPastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSeriesSerieIdOrSlugMatchesRunning<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSeriesSerieIdOrSlugMatchesRunningQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSeriesSerieIdOrSlugMatchesRunning<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSeriesSerieIdOrSlugMatchesRunningQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSeriesSerieIdOrSlugMatchesUpcoming<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSeriesSerieIdOrSlugMatchesUpcomingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSeriesSerieIdOrSlugMatchesUpcoming<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSeriesSerieIdOrSlugMatchesUpcomingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSeriesSerieIdOrSlugPlayers<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSeriesSerieIdOrSlugPlayersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSeriesSerieIdOrSlugPlayers<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSeriesSerieIdOrSlugPlayersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSeriesSerieIdOrSlugTournaments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSeriesSerieIdOrSlugTournamentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSeriesSerieIdOrSlugTournaments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSeriesSerieIdOrSlugTournamentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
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

export function useTeamsTeamIdOrSlug<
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
        ReturnType<typeof getTeamsTeamIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdOrSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdOrSlug<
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
        ReturnType<typeof getTeamsTeamIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdOrSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTeamsTeamIdOrSlugLeagues<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdOrSlugLeaguesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdOrSlugLeagues<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdOrSlugLeaguesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTeamsTeamIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTeamsTeamIdOrSlugSeries<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdOrSlugSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdOrSlugSeries<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdOrSlugSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTeamsTeamIdOrSlugTournaments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdOrSlugTournamentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdOrSlugTournaments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdOrSlugTournamentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTournaments<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTournamentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTournaments<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTournamentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTournamentsPast<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTournamentsPastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTournamentsPast<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTournamentsPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTournamentsPastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTournamentsRunning<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.running.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.running.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTournamentsRunningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTournamentsRunning<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.running.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.running.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTournamentsRunningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTournamentsUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTournamentsUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTournamentsUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTournamentsUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTournamentsTournamentIdOrSlug<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTournamentsTournamentIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTournamentsTournamentIdOrSlug<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTournamentsTournamentIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTournamentsTournamentIdOrSlugBrackets<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTournamentsTournamentIdOrSlugBracketsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTournamentsTournamentIdOrSlugBrackets<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTournamentsTournamentIdOrSlugBracketsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTournamentsTournamentIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTournamentsTournamentIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTournamentsTournamentIdOrSlugMatches<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTournamentsTournamentIdOrSlugMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTournamentsTournamentIdOrSlugPlayers<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTournamentsTournamentIdOrSlugPlayersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTournamentsTournamentIdOrSlugPlayers<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTournamentsTournamentIdOrSlugPlayersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTournamentsTournamentIdOrSlugRosters<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTournamentsTournamentIdOrSlugRostersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTournamentsTournamentIdOrSlugRosters<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTournamentsTournamentIdOrSlugRostersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTournamentsTournamentIdOrSlugStandings<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTournamentsTournamentIdOrSlugStandingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTournamentsTournamentIdOrSlugStandings<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTournamentsTournamentIdOrSlugStandingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTournamentsTournamentIdOrSlugTeams<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTournamentsTournamentIdOrSlugTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTournamentsTournamentIdOrSlugTeams<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTournamentsTournamentIdOrSlugTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVideogames<
  TData = Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videogames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVideogamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videogames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVideogamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVideogames<
  TData = Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videogames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVideogamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videogames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVideogamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useVideogamesVideogameIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.videogames>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVideogamesVideogameIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVideogamesVideogameIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.videogames>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVideogamesVideogameIdOrSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVideogamesVideogameIdOrSlugLeagues<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVideogamesVideogameIdOrSlugLeaguesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVideogamesVideogameIdOrSlugLeagues<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVideogamesVideogameIdOrSlugLeaguesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVideogamesVideogameIdOrSlugSeries<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVideogamesVideogameIdOrSlugSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVideogamesVideogameIdOrSlugSeries<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVideogamesVideogameIdOrSlugSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVideogamesVideogameIdOrSlugTournaments<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVideogamesVideogameIdOrSlugTournamentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVideogamesVideogameIdOrSlugTournaments<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVideogamesVideogameIdOrSlugTournamentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVideogamesVideogameIdOrSlugVersions<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVideogamesVideogameIdOrSlugVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVideogamesVideogameIdOrSlugVersions<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVideogamesVideogameIdOrSlugVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
