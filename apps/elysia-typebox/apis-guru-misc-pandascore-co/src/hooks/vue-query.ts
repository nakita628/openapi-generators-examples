import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAdditionsQueryOptions(options?: Parameters<typeof client.additions.get>[0]) {
  return {
    queryKey: getAdditionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.additions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdditions<
  TData = Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.additions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.additions.get>>, { error: null }>['data'],
          ReturnType<typeof getAdditionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.additions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdditionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.additions.get({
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

export function getChangesQueryKey(options?: Parameters<typeof client.changes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changes', '/changes', keyArgs] as const
}

export function getChangesQueryOptions(options?: Parameters<typeof client.changes.get>[0]) {
  return {
    queryKey: getChangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
          ReturnType<typeof getChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.changes.get({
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

export function getDeletionsQueryKey(options?: Parameters<typeof client.deletions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deletions', '/deletions', keyArgs] as const
}

export function getDeletionsQueryOptions(options?: Parameters<typeof client.deletions.get>[0]) {
  return {
    queryKey: getDeletionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deletions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeletions<
  TData = Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deletions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.deletions.get>>, { error: null }>['data'],
          ReturnType<typeof getDeletionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deletions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeletionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deletions.get({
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

export function getIncidentsQueryKey(options?: Parameters<typeof client.incidents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['incidents', '/incidents', keyArgs] as const
}

export function getIncidentsQueryOptions(options?: Parameters<typeof client.incidents.get>[0]) {
  return {
    queryKey: getIncidentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.incidents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
          ReturnType<typeof getIncidentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIncidentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.incidents.get({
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

export function getLeaguesQueryKey(options?: Parameters<typeof client.leagues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues', keyArgs] as const
}

export function getLeaguesQueryOptions(options?: Parameters<typeof client.leagues.get>[0]) {
  return {
    queryKey: getLeaguesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.leagues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLeagues<
  TData = Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.leagues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.leagues.get>>, { error: null }>['data'],
          ReturnType<typeof getLeaguesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.leagues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLeaguesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.leagues.get({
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

export function getLeaguesLeagueIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
) {
  return ['leagues', '/leagues/{league_id_or_slug}', toValue(params)] as const
}

export function getLeaguesLeagueIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLeaguesLeagueIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaguesLeagueIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaguesLeagueIdOrSlugMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/matches', toValue(params), keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdOrSlugMatchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaguesLeagueIdOrSlugMatchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaguesLeagueIdOrSlugMatchesPastQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['past']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/matches/past', toValue(params), keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugMatchesPastQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['past']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdOrSlugMatchesPastQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .matches.past.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['past']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesPastQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaguesLeagueIdOrSlugMatchesPastQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .matches.past.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaguesLeagueIdOrSlugMatchesRunningQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['running']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'leagues',
    '/leagues/{league_id_or_slug}/matches/running',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLeaguesLeagueIdOrSlugMatchesRunningQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['running']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdOrSlugMatchesRunningQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .matches.running.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['running']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesRunningQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLeaguesLeagueIdOrSlugMatchesRunningQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .matches.running.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'leagues',
    '/leagues/{league_id_or_slug}/matches/upcoming',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLeaguesLeagueIdOrSlugMatchesUpcomingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .matches.upcoming.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matches']['upcoming']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLeaguesLeagueIdOrSlugMatchesUpcomingQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .matches.upcoming.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaguesLeagueIdOrSlugSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/series', toValue(params), keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['series']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdOrSlugSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdOrSlugSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaguesLeagueIdOrSlugSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .series.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaguesLeagueIdOrSlugTournamentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['tournaments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['leagues', '/leagues/{league_id_or_slug}/tournaments', toValue(params), keyArgs] as const
}

export function getLeaguesLeagueIdOrSlugTournamentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['tournaments']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdOrSlugTournamentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .tournaments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['tournaments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdOrSlugTournamentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaguesLeagueIdOrSlugTournamentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .tournaments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLivesQueryKey(options?: Parameters<typeof client.lives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lives', '/lives', keyArgs] as const
}

export function getLivesQueryOptions(options?: Parameters<typeof client.lives.get>[0]) {
  return {
    queryKey: getLivesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLives<
  TData = Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lives.get>>, { error: null }>['data'],
          ReturnType<typeof getLivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLivesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lives.get({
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

export function getMatchesQueryKey(options?: Parameters<typeof client.matches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matches', '/matches', keyArgs] as const
}

export function getMatchesQueryOptions(options?: Parameters<typeof client.matches.get>[0]) {
  return {
    queryKey: getMatchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.matches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMatches<
  TData = Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.matches.get>>, { error: null }>['data'],
          ReturnType<typeof getMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMatchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.matches.get({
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

export function getMatchesPastQueryKey(options?: Parameters<typeof client.matches.past.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matches', '/matches/past', keyArgs] as const
}

export function getMatchesPastQueryOptions(
  options?: Parameters<typeof client.matches.past.get>[0],
) {
  return {
    queryKey: getMatchesPastQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.matches.past.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMatchesPast<
  TData = Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.matches.past.get>>, { error: null }>['data'],
          ReturnType<typeof getMatchesPastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMatchesPastQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.matches.past.get({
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

export function getMatchesRunningQueryKey(
  options?: Parameters<typeof client.matches.running.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matches', '/matches/running', keyArgs] as const
}

export function getMatchesRunningQueryOptions(
  options?: Parameters<typeof client.matches.running.get>[0],
) {
  return {
    queryKey: getMatchesRunningQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.matches.running.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMatchesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.running.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.matches.running.get>>, { error: null }>['data'],
          ReturnType<typeof getMatchesRunningQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.running.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMatchesRunningQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.matches.running.get({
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

export function getMatchesUpcomingQueryKey(
  options?: Parameters<typeof client.matches.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matches', '/matches/upcoming', keyArgs] as const
}

export function getMatchesUpcomingQueryOptions(
  options?: Parameters<typeof client.matches.upcoming.get>[0],
) {
  return {
    queryKey: getMatchesUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.matches.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMatchesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matches.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.matches.upcoming.get>>, { error: null }>['data'],
          ReturnType<typeof getMatchesUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matches.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMatchesUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.matches.upcoming.get({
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

export function getMatchesMatchIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.matches>[0]>,
) {
  return ['matches', '/matches/{match_id_or_slug}', toValue(params)] as const
}

export function getMatchesMatchIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.matches>['get']>[0],
) {
  return {
    queryKey: computed(() => getMatchesMatchIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .matches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMatchesMatchIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.matches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.matches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMatchesMatchIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMatchesMatchIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .matches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMatchesMatchIdOrSlugOpponentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.matches>[0]>,
) {
  return ['matches', '/matches/{match_id_or_slug}/opponents', toValue(params)] as const
}

export function getMatchesMatchIdOrSlugOpponentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.matches>['opponents']['get']>[0],
) {
  return {
    queryKey: computed(() => getMatchesMatchIdOrSlugOpponentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .matches(toValue(params))
        .opponents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.matches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.matches>['opponents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMatchesMatchIdOrSlugOpponentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMatchesMatchIdOrSlugOpponentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .matches(toValue(params))
          .opponents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersQueryKey(options?: Parameters<typeof client.players.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players', keyArgs] as const
}

export function getPlayersQueryOptions(options?: Parameters<typeof client.players.get>[0]) {
  return {
    queryKey: getPlayersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayers<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.players.get({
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

export function getPlayersPlayerIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
) {
  return ['players', '/players/{player_id_or_slug}', toValue(params)] as const
}

export function getPlayersPlayerIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersPlayerIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlayersPlayerIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersPlayerIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersPlayerIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersPlayerIdOrSlugMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{player_id_or_slug}/matches', toValue(params), keyArgs] as const
}

export function getPlayersPlayerIdOrSlugMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersPlayerIdOrSlugMatchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['matches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersPlayerIdOrSlugMatchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersPlayerIdOrSlugMatchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesQueryKey(options?: Parameters<typeof client.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series', keyArgs] as const
}

export function getSeriesQueryOptions(options?: Parameters<typeof client.series.get>[0]) {
  return {
    queryKey: getSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          ReturnType<typeof getSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.get({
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

export function getSeriesPastQueryKey(options?: Parameters<typeof client.series.past.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/past', keyArgs] as const
}

export function getSeriesPastQueryOptions(options?: Parameters<typeof client.series.past.get>[0]) {
  return {
    queryKey: getSeriesPastQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.past.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesPast<
  TData = Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.series.past.get>>, { error: null }>['data'],
          ReturnType<typeof getSeriesPastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesPastQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.past.get({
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

export function getSeriesRunningQueryKey(
  options?: Parameters<typeof client.series.running.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/running', keyArgs] as const
}

export function getSeriesRunningQueryOptions(
  options?: Parameters<typeof client.series.running.get>[0],
) {
  return {
    queryKey: getSeriesRunningQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.running.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesRunning<
  TData = Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.running.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.series.running.get>>, { error: null }>['data'],
          ReturnType<typeof getSeriesRunningQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.running.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesRunningQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.running.get({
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

export function getSeriesUpcomingQueryKey(
  options?: Parameters<typeof client.series.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/upcoming', keyArgs] as const
}

export function getSeriesUpcomingQueryOptions(
  options?: Parameters<typeof client.series.upcoming.get>[0],
) {
  return {
    queryKey: getSeriesUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.series.upcoming.get>>, { error: null }>['data'],
          ReturnType<typeof getSeriesUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.upcoming.get({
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

export function getSeriesSerieIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
) {
  return ['series', '/series/{serie_id_or_slug}', toValue(params)] as const
}

export function getSeriesSerieIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesSerieIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesSerieIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesSerieIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSeriesSerieIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesSerieIdOrSlugMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/matches', toValue(params), keyArgs] as const
}

export function getSeriesSerieIdOrSlugMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesSerieIdOrSlugMatchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesSerieIdOrSlugMatchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSeriesSerieIdOrSlugMatchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesSerieIdOrSlugMatchesPastQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['matches']['past']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/matches/past', toValue(params), keyArgs] as const
}

export function getSeriesSerieIdOrSlugMatchesPastQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['matches']['past']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesSerieIdOrSlugMatchesPastQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .matches.past.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['past']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesSerieIdOrSlugMatchesPastQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSeriesSerieIdOrSlugMatchesPastQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .matches.past.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesSerieIdOrSlugMatchesRunningQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['matches']['running']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/matches/running', toValue(params), keyArgs] as const
}

export function getSeriesSerieIdOrSlugMatchesRunningQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['matches']['running']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesSerieIdOrSlugMatchesRunningQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .matches.running.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['running']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesSerieIdOrSlugMatchesRunningQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSeriesSerieIdOrSlugMatchesRunningQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .matches.running.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesSerieIdOrSlugMatchesUpcomingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['matches']['upcoming']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'series',
    '/series/{serie_id_or_slug}/matches/upcoming',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSeriesSerieIdOrSlugMatchesUpcomingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['matches']['upcoming']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesSerieIdOrSlugMatchesUpcomingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .matches.upcoming.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['matches']['upcoming']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesSerieIdOrSlugMatchesUpcomingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSeriesSerieIdOrSlugMatchesUpcomingQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .matches.upcoming.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesSerieIdOrSlugPlayersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['players']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/players', toValue(params), keyArgs] as const
}

export function getSeriesSerieIdOrSlugPlayersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['players']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesSerieIdOrSlugPlayersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['players']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesSerieIdOrSlugPlayersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSeriesSerieIdOrSlugPlayersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .players.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesSerieIdOrSlugTournamentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['tournaments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{serie_id_or_slug}/tournaments', toValue(params), keyArgs] as const
}

export function getSeriesSerieIdOrSlugTournamentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['tournaments']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesSerieIdOrSlugTournamentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .tournaments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['tournaments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesSerieIdOrSlugTournamentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSeriesSerieIdOrSlugTournamentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .tournaments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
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

export function getTeamsTeamIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{team_id_or_slug}', toValue(params)] as const
}

export function getTeamsTeamIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamIdOrSlug<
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
          ReturnType<typeof getTeamsTeamIdOrSlugQueryKey>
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
      queryKey: computed(() => getTeamsTeamIdOrSlugQueryKey(params)),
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

export function getTeamsTeamIdOrSlugLeaguesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['leagues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id_or_slug}/leagues', toValue(params), keyArgs] as const
}

export function getTeamsTeamIdOrSlugLeaguesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['leagues']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdOrSlugLeaguesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .leagues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['leagues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdOrSlugLeaguesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdOrSlugLeaguesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .leagues.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsTeamIdOrSlugMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id_or_slug}/matches', toValue(params), keyArgs] as const
}

export function getTeamsTeamIdOrSlugMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdOrSlugMatchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['matches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdOrSlugMatchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdOrSlugMatchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsTeamIdOrSlugSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id_or_slug}/series', toValue(params), keyArgs] as const
}

export function getTeamsTeamIdOrSlugSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['series']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdOrSlugSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdOrSlugSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdOrSlugSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .series.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsTeamIdOrSlugTournamentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['tournaments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id_or_slug}/tournaments', toValue(params), keyArgs] as const
}

export function getTeamsTeamIdOrSlugTournamentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['tournaments']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdOrSlugTournamentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .tournaments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['tournaments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdOrSlugTournamentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdOrSlugTournamentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .tournaments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTournamentsQueryKey(options?: Parameters<typeof client.tournaments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments', keyArgs] as const
}

export function getTournamentsQueryOptions(options?: Parameters<typeof client.tournaments.get>[0]) {
  return {
    queryKey: getTournamentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tournaments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTournaments<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tournaments.get>>, { error: null }>['data'],
          ReturnType<typeof getTournamentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTournamentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tournaments.get({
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

export function getTournamentsPastQueryKey(
  options?: Parameters<typeof client.tournaments.past.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/past', keyArgs] as const
}

export function getTournamentsPastQueryOptions(
  options?: Parameters<typeof client.tournaments.past.get>[0],
) {
  return {
    queryKey: getTournamentsPastQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tournaments.past.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTournamentsPast<
  TData = Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tournaments.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tournaments.past.get>>, { error: null }>['data'],
          ReturnType<typeof getTournamentsPastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTournamentsPastQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tournaments.past.get({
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

export function getTournamentsRunningQueryKey(
  options?: Parameters<typeof client.tournaments.running.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/running', keyArgs] as const
}

export function getTournamentsRunningQueryOptions(
  options?: Parameters<typeof client.tournaments.running.get>[0],
) {
  return {
    queryKey: getTournamentsRunningQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tournaments.running.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tournaments.running.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tournaments.running.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsRunningQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.running.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTournamentsRunningQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tournaments.running.get({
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

export function getTournamentsUpcomingQueryKey(
  options?: Parameters<typeof client.tournaments.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tournaments', '/tournaments/upcoming', keyArgs] as const
}

export function getTournamentsUpcomingQueryOptions(
  options?: Parameters<typeof client.tournaments.upcoming.get>[0],
) {
  return {
    queryKey: getTournamentsUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tournaments.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tournaments.upcoming.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tournaments.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTournamentsUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tournaments.upcoming.get({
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

export function getTournamentsTournamentIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
) {
  return ['tournaments', '/tournaments/{tournament_id_or_slug}', toValue(params)] as const
}

export function getTournamentsTournamentIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['get']>[0],
) {
  return {
    queryKey: computed(() => getTournamentsTournamentIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tournaments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsTournamentIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTournamentsTournamentIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tournaments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTournamentsTournamentIdOrSlugBracketsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['brackets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tournaments',
    '/tournaments/{tournament_id_or_slug}/brackets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTournamentsTournamentIdOrSlugBracketsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['brackets']['get']>[0],
) {
  return {
    queryKey: computed(() => getTournamentsTournamentIdOrSlugBracketsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tournaments(toValue(params))
        .brackets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['brackets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsTournamentIdOrSlugBracketsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTournamentsTournamentIdOrSlugBracketsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tournaments(toValue(params))
          .brackets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTournamentsTournamentIdOrSlugMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tournaments',
    '/tournaments/{tournament_id_or_slug}/matches',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTournamentsTournamentIdOrSlugMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getTournamentsTournamentIdOrSlugMatchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tournaments(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['matches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsTournamentIdOrSlugMatchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTournamentsTournamentIdOrSlugMatchesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tournaments(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTournamentsTournamentIdOrSlugPlayersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['players']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tournaments',
    '/tournaments/{tournament_id_or_slug}/players',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTournamentsTournamentIdOrSlugPlayersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['players']['get']>[0],
) {
  return {
    queryKey: computed(() => getTournamentsTournamentIdOrSlugPlayersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tournaments(toValue(params))
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['players']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsTournamentIdOrSlugPlayersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTournamentsTournamentIdOrSlugPlayersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tournaments(toValue(params))
          .players.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTournamentsTournamentIdOrSlugRostersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
) {
  return ['tournaments', '/tournaments/{tournament_id_or_slug}/rosters', toValue(params)] as const
}

export function getTournamentsTournamentIdOrSlugRostersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['rosters']['get']>[0],
) {
  return {
    queryKey: computed(() => getTournamentsTournamentIdOrSlugRostersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tournaments(toValue(params))
        .rosters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['rosters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsTournamentIdOrSlugRostersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTournamentsTournamentIdOrSlugRostersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tournaments(toValue(params))
          .rosters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTournamentsTournamentIdOrSlugStandingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['standings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tournaments',
    '/tournaments/{tournament_id_or_slug}/standings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTournamentsTournamentIdOrSlugStandingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['standings']['get']>[0],
) {
  return {
    queryKey: computed(() => getTournamentsTournamentIdOrSlugStandingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tournaments(toValue(params))
        .standings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['standings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsTournamentIdOrSlugStandingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTournamentsTournamentIdOrSlugStandingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tournaments(toValue(params))
          .standings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTournamentsTournamentIdOrSlugTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tournaments',
    '/tournaments/{tournament_id_or_slug}/teams',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTournamentsTournamentIdOrSlugTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.tournaments>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getTournamentsTournamentIdOrSlugTeamsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tournaments(toValue(params))
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tournaments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tournaments>['teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTournamentsTournamentIdOrSlugTeamsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTournamentsTournamentIdOrSlugTeamsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tournaments(toValue(params))
          .teams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideogamesQueryKey(options?: Parameters<typeof client.videogames.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videogames', '/videogames', keyArgs] as const
}

export function getVideogamesQueryOptions(options?: Parameters<typeof client.videogames.get>[0]) {
  return {
    queryKey: getVideogamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.videogames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVideogames<
  TData = Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videogames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.videogames.get>>, { error: null }>['data'],
          ReturnType<typeof getVideogamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videogames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVideogamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.videogames.get({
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

export function getVideogamesVideogameIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
) {
  return ['videogames', '/videogames/{videogame_id_or_slug}', toValue(params)] as const
}

export function getVideogamesVideogameIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['get']>[0],
) {
  return {
    queryKey: computed(() => getVideogamesVideogameIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videogames(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideogamesVideogameIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideogamesVideogameIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVideogamesVideogameIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videogames(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideogamesVideogameIdOrSlugLeaguesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['leagues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'videogames',
    '/videogames/{videogame_id_or_slug}/leagues',
    toValue(params),
    keyArgs,
  ] as const
}

export function getVideogamesVideogameIdOrSlugLeaguesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['leagues']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideogamesVideogameIdOrSlugLeaguesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videogames(toValue(params))
        .leagues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['leagues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideogamesVideogameIdOrSlugLeaguesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getVideogamesVideogameIdOrSlugLeaguesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videogames(toValue(params))
          .leagues.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideogamesVideogameIdOrSlugSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'videogames',
    '/videogames/{videogame_id_or_slug}/series',
    toValue(params),
    keyArgs,
  ] as const
}

export function getVideogamesVideogameIdOrSlugSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['series']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideogamesVideogameIdOrSlugSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videogames(toValue(params))
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideogamesVideogameIdOrSlugSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVideogamesVideogameIdOrSlugSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videogames(toValue(params))
          .series.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideogamesVideogameIdOrSlugTournamentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['tournaments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'videogames',
    '/videogames/{videogame_id_or_slug}/tournaments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getVideogamesVideogameIdOrSlugTournamentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['tournaments']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideogamesVideogameIdOrSlugTournamentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videogames(toValue(params))
        .tournaments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['tournaments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideogamesVideogameIdOrSlugTournamentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getVideogamesVideogameIdOrSlugTournamentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videogames(toValue(params))
          .tournaments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideogamesVideogameIdOrSlugVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'videogames',
    '/videogames/{videogame_id_or_slug}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getVideogamesVideogameIdOrSlugVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: Parameters<ReturnType<typeof client.videogames>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideogamesVideogameIdOrSlugVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videogames(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.videogames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videogames>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideogamesVideogameIdOrSlugVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getVideogamesVideogameIdOrSlugVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videogames(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
