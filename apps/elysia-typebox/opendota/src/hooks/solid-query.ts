import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBenchmarksKey() {
  return ['benchmarks'] as const
}

export function getConstantsKey() {
  return ['constants'] as const
}

export function getDistributionsKey() {
  return ['distributions'] as const
}

export function getExplorerKey() {
  return ['explorer'] as const
}

export function getFindMatchesKey() {
  return ['findMatches'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getHeroStatsKey() {
  return ['heroStats'] as const
}

export function getHeroesKey() {
  return ['heroes'] as const
}

export function getLeaguesKey() {
  return ['leagues'] as const
}

export function getLiveKey() {
  return ['live'] as const
}

export function getMatchesKey() {
  return ['matches'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getParsedMatchesKey() {
  return ['parsedMatches'] as const
}

export function getPlayersKey() {
  return ['players'] as const
}

export function getProMatchesKey() {
  return ['proMatches'] as const
}

export function getProPlayersKey() {
  return ['proPlayers'] as const
}

export function getPublicMatchesKey() {
  return ['publicMatches'] as const
}

export function getRankingsKey() {
  return ['rankings'] as const
}

export function getRecordsKey() {
  return ['records'] as const
}

export function getRequestKey() {
  return ['request'] as const
}

export function getScenariosKey() {
  return ['scenarios'] as const
}

export function getSchemaKey() {
  return ['schema'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTopPlayersKey() {
  return ['topPlayers'] as const
}

export function getMatchesMatchIdQueryKey(params: Parameters<typeof client.matches>[0]) {
  return ['matches', '/matches/{match_id}', params] as const
}

export function getMatchesMatchIdQueryOptions<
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
    ReturnType<typeof getMatchesMatchIdQueryKey>
  >({
    queryKey: getMatchesMatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .matches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMatchesMatchId<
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
          ReturnType<typeof getMatchesMatchIdQueryKey>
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
    return { ...getMatchesMatchIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPlayersAccountIdQueryKey(params: Parameters<typeof client.players>[0]) {
  return ['players', '/players/{account_id}', params] as const
}

export function getPlayersAccountIdQueryOptions<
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
    ReturnType<typeof getPlayersAccountIdQueryKey>
  >({
    queryKey: getPlayersAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountId<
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
          ReturnType<typeof getPlayersAccountIdQueryKey>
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
    return { ...getPlayersAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPlayersAccountIdWlQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['wl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/wl', params, keyArgs] as const
}

export function getPlayersAccountIdWlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['wl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdWlQueryKey>
  >({
    queryKey: getPlayersAccountIdWlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .wl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdWl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdWlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wl']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdWlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdRecentMatchesQueryKey(
  params: Parameters<typeof client.players>[0],
) {
  return ['players', '/players/{account_id}/recentMatches', params] as const
}

export function getPlayersAccountIdRecentMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['recentMatches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdRecentMatchesQueryKey>
  >({
    queryKey: getPlayersAccountIdRecentMatchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .recentMatches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdRecentMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdRecentMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['recentMatches']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdRecentMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdMatchesQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/matches', params, keyArgs] as const
}

export function getPlayersAccountIdMatchesQueryOptions<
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
    ReturnType<typeof getPlayersAccountIdMatchesQueryKey>
  >({
    queryKey: getPlayersAccountIdMatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdMatches<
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
          ReturnType<typeof getPlayersAccountIdMatchesQueryKey>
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
      ...getPlayersAccountIdMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdHeroesQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['heroes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/heroes', params, keyArgs] as const
}

export function getPlayersAccountIdHeroesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['heroes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdHeroesQueryKey>
  >({
    queryKey: getPlayersAccountIdHeroesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .heroes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdHeroes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdHeroesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['heroes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdHeroesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdPeersQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['peers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/peers', params, keyArgs] as const
}

export function getPlayersAccountIdPeersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['peers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdPeersQueryKey>
  >({
    queryKey: getPlayersAccountIdPeersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .peers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdPeers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdPeersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['peers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdPeersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdProsQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['pros']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/pros', params, keyArgs] as const
}

export function getPlayersAccountIdProsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['pros']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdProsQueryKey>
  >({
    queryKey: getPlayersAccountIdProsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .pros.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdPros<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdProsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['pros']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdProsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdTotalsQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['totals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/totals', params, keyArgs] as const
}

export function getPlayersAccountIdTotalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['totals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdTotalsQueryKey>
  >({
    queryKey: getPlayersAccountIdTotalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .totals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdTotals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdTotalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['totals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdTotalsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdCountsQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['counts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/counts', params, keyArgs] as const
}

export function getPlayersAccountIdCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['counts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdCountsQueryKey>
  >({
    queryKey: getPlayersAccountIdCountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .counts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdCounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdCountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['counts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdCountsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdHistogramsFieldQueryKey(
  params: Parameters<typeof client.players>[0],
  params2: Parameters<ReturnType<typeof client.players>['histograms']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/histograms/{field}', params, params2, keyArgs] as const
}

export function getPlayersAccountIdHistogramsFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  params2: Parameters<ReturnType<typeof client.players>['histograms']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdHistogramsFieldQueryKey>
  >({
    queryKey: getPlayersAccountIdHistogramsFieldQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .histograms(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdHistogramsField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  params2: () => Parameters<ReturnType<typeof client.players>['histograms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdHistogramsFieldQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdHistogramsFieldQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdWardmapQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['wardmap']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/wardmap', params, keyArgs] as const
}

export function getPlayersAccountIdWardmapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['wardmap']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdWardmapQueryKey>
  >({
    queryKey: getPlayersAccountIdWardmapQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .wardmap.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdWardmap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdWardmapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wardmap']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdWardmapQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdWordcloudQueryKey(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['wordcloud']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/wordcloud', params, keyArgs] as const
}

export function getPlayersAccountIdWordcloudQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['wordcloud']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdWordcloudQueryKey>
  >({
    queryKey: getPlayersAccountIdWordcloudQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .wordcloud.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdWordcloud<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdWordcloudQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wordcloud']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdWordcloudQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdRatingsQueryKey(params: Parameters<typeof client.players>[0]) {
  return ['players', '/players/{account_id}/ratings', params] as const
}

export function getPlayersAccountIdRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdRatingsQueryKey>
  >({
    queryKey: getPlayersAccountIdRatingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['ratings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdRatingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlayersAccountIdRankingsQueryKey(params: Parameters<typeof client.players>[0]) {
  return ['players', '/players/{account_id}/rankings', params] as const
}

export function getPlayersAccountIdRankingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['rankings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersAccountIdRankingsQueryKey>
  >({
    queryKey: getPlayersAccountIdRankingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .rankings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlayersAccountIdRankings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlayersAccountIdRankingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['rankings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlayersAccountIdRankingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostPlayersAccountIdRefreshMutationKey() {
  return ['players', '/players/{account_id}/refresh', 'POST'] as const
}

export function getPostPlayersAccountIdRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.players>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.players>['refresh']['post']>[0]
      options?: Parameters<ReturnType<typeof client.players>['refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlayersAccountIdRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.players(params).refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlayersAccountIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['refresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.players>['refresh']['post']>[0]
            options?: Parameters<ReturnType<typeof client.players>['refresh']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlayersAccountIdRefreshMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTopPlayersQueryKey(options?: Parameters<typeof client.topPlayers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topPlayers', '/topPlayers', keyArgs] as const
}

export function getTopPlayersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topPlayers.get>>['error'], null>,
>(options?: Parameters<typeof client.topPlayers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopPlayersQueryKey>
  >({
    queryKey: getTopPlayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.topPlayers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTopPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topPlayers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTopPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topPlayers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopPlayersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProPlayersQueryKey() {
  return ['proPlayers', '/proPlayers'] as const
}

export function getProPlayersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proPlayers.get>>['error'], null>,
>(options?: Parameters<typeof client.proPlayers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProPlayersQueryKey>
  >({
    queryKey: getProPlayersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.proPlayers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proPlayers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proPlayers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProPlayersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProMatchesQueryKey(options?: Parameters<typeof client.proMatches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proMatches', '/proMatches', keyArgs] as const
}

export function getProMatchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proMatches.get>>['error'], null>,
>(options?: Parameters<typeof client.proMatches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProMatchesQueryKey>
  >({
    queryKey: getProMatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.proMatches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProMatches<
  TData = Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proMatches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proMatches.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProMatchesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPublicMatchesQueryKey(options?: Parameters<typeof client.publicMatches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['publicMatches', '/publicMatches', keyArgs] as const
}

export function getPublicMatchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publicMatches.get>>['error'], null>,
>(options?: Parameters<typeof client.publicMatches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublicMatchesQueryKey>
  >({
    queryKey: getPublicMatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.publicMatches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPublicMatches<
  TData = Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publicMatches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPublicMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publicMatches.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPublicMatchesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getParsedMatchesQueryKey(options?: Parameters<typeof client.parsedMatches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parsedMatches', '/parsedMatches', keyArgs] as const
}

export function getParsedMatchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parsedMatches.get>>['error'], null>,
>(options?: Parameters<typeof client.parsedMatches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getParsedMatchesQueryKey>
  >({
    queryKey: getParsedMatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.parsedMatches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createParsedMatches<
  TData = Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parsedMatches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getParsedMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.parsedMatches.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getParsedMatchesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getExplorerQueryKey(options?: Parameters<typeof client.explorer.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['explorer', '/explorer', keyArgs] as const
}

export function getExplorerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.explorer.get>>['error'], null>,
>(options?: Parameters<typeof client.explorer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExplorerQueryKey>
  >({
    queryKey: getExplorerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.explorer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExplorer<
  TData = Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.explorer.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getExplorerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.explorer.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExplorerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetadataQueryKey() {
  return ['metadata', '/metadata'] as const
}

export function getMetadataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataQueryKey>
  >({
    queryKey: getMetadataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetadataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDistributionsQueryKey() {
  return ['distributions', '/distributions'] as const
}

export function getDistributionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(options?: Parameters<typeof client.distributions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDistributionsQueryKey>
  >({
    queryKey: getDistributionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.distributions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDistributions<
  TData = Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDistributionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.distributions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDistributionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getBenchmarksQueryKey(options: Parameters<typeof client.benchmarks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benchmarks', '/benchmarks', keyArgs] as const
}

export function getBenchmarksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benchmarks.get>>['error'], null>,
>(options: Parameters<typeof client.benchmarks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBenchmarksQueryKey>
  >({
    queryKey: getBenchmarksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benchmarks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBenchmarks<
  TData = Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benchmarks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBenchmarksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.benchmarks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBenchmarksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRequestJobIdQueryKey(params: Parameters<typeof client.request>[0]) {
  return ['request', '/request/{jobId}', params] as const
}

export function getRequestJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.request>[0],
  options?: Parameters<ReturnType<typeof client.request>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRequestJobIdQueryKey>
  >({
    queryKey: getRequestJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .request(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRequestJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.request>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRequestJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.request>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRequestJobIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRequestMatchIdMutationKey() {
  return ['request', '/request/{match_id}', 'POST'] as const
}

export function getPostRequestMatchIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.request>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.request>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.request>['post']>[0]
      options?: Parameters<ReturnType<typeof client.request>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestMatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.request(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequestMatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.request>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.request>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.request>['post']>[0]
            options?: Parameters<ReturnType<typeof client.request>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestMatchIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFindMatchesQueryKey(options?: Parameters<typeof client.findMatches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findMatches', '/findMatches', keyArgs] as const
}

export function getFindMatchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findMatches.get>>['error'], null>,
>(options?: Parameters<typeof client.findMatches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindMatchesQueryKey>
  >({
    queryKey: getFindMatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.findMatches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFindMatches<
  TData = Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findMatches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFindMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.findMatches.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFindMatchesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHeroesQueryKey() {
  return ['heroes', '/heroes'] as const
}

export function getHeroesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroes.get>>['error'], null>,
>(options?: Parameters<typeof client.heroes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeroesQueryKey>
  >({
    queryKey: getHeroesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.heroes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHeroes<
  TData = Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHeroesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heroes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeroesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHeroStatsQueryKey() {
  return ['heroStats', '/heroStats'] as const
}

export function getHeroStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroStats.get>>['error'], null>,
>(options?: Parameters<typeof client.heroStats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeroStatsQueryKey>
  >({
    queryKey: getHeroStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.heroStats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHeroStats<
  TData = Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroStats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHeroStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heroStats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeroStatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHeroesHeroIdMatchesQueryKey(params: Parameters<typeof client.heroes>[0]) {
  return ['heroes', '/heroes/{hero_id}/matches', params] as const
}

export function getHeroesHeroIdMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.heroes>[0],
  options?: Parameters<ReturnType<typeof client.heroes>['matches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeroesHeroIdMatchesQueryKey>
  >({
    queryKey: getHeroesHeroIdMatchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .heroes(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeroesHeroIdMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.heroes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeroesHeroIdMatchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['matches']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeroesHeroIdMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHeroesHeroIdMatchupsQueryKey(params: Parameters<typeof client.heroes>[0]) {
  return ['heroes', '/heroes/{hero_id}/matchups', params] as const
}

export function getHeroesHeroIdMatchupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.heroes>[0],
  options?: Parameters<ReturnType<typeof client.heroes>['matchups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeroesHeroIdMatchupsQueryKey>
  >({
    queryKey: getHeroesHeroIdMatchupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .heroes(params)
        .matchups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeroesHeroIdMatchups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.heroes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeroesHeroIdMatchupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['matchups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeroesHeroIdMatchupsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHeroesHeroIdDurationsQueryKey(params: Parameters<typeof client.heroes>[0]) {
  return ['heroes', '/heroes/{hero_id}/durations', params] as const
}

export function getHeroesHeroIdDurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.heroes>[0],
  options?: Parameters<ReturnType<typeof client.heroes>['durations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeroesHeroIdDurationsQueryKey>
  >({
    queryKey: getHeroesHeroIdDurationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .heroes(params)
        .durations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeroesHeroIdDurations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.heroes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeroesHeroIdDurationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['durations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeroesHeroIdDurationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHeroesHeroIdPlayersQueryKey(params: Parameters<typeof client.heroes>[0]) {
  return ['heroes', '/heroes/{hero_id}/players', params] as const
}

export function getHeroesHeroIdPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.heroes>[0],
  options?: Parameters<ReturnType<typeof client.heroes>['players']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeroesHeroIdPlayersQueryKey>
  >({
    queryKey: getHeroesHeroIdPlayersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .heroes(params)
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeroesHeroIdPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.heroes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeroesHeroIdPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['players']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeroesHeroIdPlayersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHeroesHeroIdItemPopularityQueryKey(params: Parameters<typeof client.heroes>[0]) {
  return ['heroes', '/heroes/{hero_id}/itemPopularity', params] as const
}

export function getHeroesHeroIdItemPopularityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.heroes>[0],
  options?: Parameters<ReturnType<typeof client.heroes>['itemPopularity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeroesHeroIdItemPopularityQueryKey>
  >({
    queryKey: getHeroesHeroIdItemPopularityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .heroes(params)
        .itemPopularity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeroesHeroIdItemPopularity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.heroes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeroesHeroIdItemPopularityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['itemPopularity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeroesHeroIdItemPopularityQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLeaguesQueryKey() {
  return ['leagues', '/leagues'] as const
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
    queryKey: getLeaguesQueryKey(),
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

export function getLeaguesLeagueIdQueryKey(params: Parameters<typeof client.leagues>[0]) {
  return ['leagues', '/leagues/{league_id}', params] as const
}

export function getLeaguesLeagueIdQueryOptions<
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
    ReturnType<typeof getLeaguesLeagueIdQueryKey>
  >({
    queryKey: getLeaguesLeagueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLeaguesLeagueId<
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
          ReturnType<typeof getLeaguesLeagueIdQueryKey>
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
    return { ...getLeaguesLeagueIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLeaguesLeagueIdMatchesQueryKey(params: Parameters<typeof client.leagues>[0]) {
  return ['leagues', '/leagues/{league_id}/matches', params] as const
}

export function getLeaguesLeagueIdMatchesQueryOptions<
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
    ReturnType<typeof getLeaguesLeagueIdMatchesQueryKey>
  >({
    queryKey: getLeaguesLeagueIdMatchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLeaguesLeagueIdMatches<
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
          ReturnType<typeof getLeaguesLeagueIdMatchesQueryKey>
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
      ...getLeaguesLeagueIdMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLeaguesLeagueIdMatchIdsQueryKey(params: Parameters<typeof client.leagues>[0]) {
  return ['leagues', '/leagues/{league_id}/matchIds', params] as const
}

export function getLeaguesLeagueIdMatchIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['matchIds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdMatchIdsQueryKey>
  >({
    queryKey: getLeaguesLeagueIdMatchIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .matchIds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLeaguesLeagueIdMatchIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdMatchIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matchIds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdMatchIdsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLeaguesLeagueIdTeamsQueryKey(params: Parameters<typeof client.leagues>[0]) {
  return ['leagues', '/leagues/{league_id}/teams', params] as const
}

export function getLeaguesLeagueIdTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.leagues>[0],
  options?: Parameters<ReturnType<typeof client.leagues>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaguesLeagueIdTeamsQueryKey>
  >({
    queryKey: getLeaguesLeagueIdTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .leagues(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLeaguesLeagueIdTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.leagues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLeaguesLeagueIdTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLeaguesLeagueIdTeamsQueryOptions<TData, TError>(params(), clientOptions),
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

export function getTeamsTeamIdQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_id}', params] as const
}

export function getTeamsTeamIdQueryOptions<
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
    ReturnType<typeof getTeamsTeamIdQueryKey>
  >({
    queryKey: getTeamsTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsTeamId<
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
          ReturnType<typeof getTeamsTeamIdQueryKey>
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
    return { ...getTeamsTeamIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTeamsTeamIdMatchesQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_id}/matches', params] as const
}

export function getTeamsTeamIdMatchesQueryOptions<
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
    ReturnType<typeof getTeamsTeamIdMatchesQueryKey>
  >({
    queryKey: getTeamsTeamIdMatchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsTeamIdMatches<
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
          ReturnType<typeof getTeamsTeamIdMatchesQueryKey>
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
      ...getTeamsTeamIdMatchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTeamsTeamIdPlayersQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_id}/players', params] as const
}

export function getTeamsTeamIdPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['players']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdPlayersQueryKey>
  >({
    queryKey: getTeamsTeamIdPlayersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsTeamIdPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['players']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdPlayersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTeamsTeamIdHeroesQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_id}/heroes', params] as const
}

export function getTeamsTeamIdHeroesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['heroes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdHeroesQueryKey>
  >({
    queryKey: getTeamsTeamIdHeroesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .heroes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsTeamIdHeroes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdHeroesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['heroes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsTeamIdHeroesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRecordsFieldQueryKey(params: Parameters<typeof client.records>[0]) {
  return ['records', '/records/{field}', params] as const
}

export function getRecordsFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: Parameters<ReturnType<typeof client.records>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordsFieldQueryKey>
  >({
    queryKey: getRecordsFieldQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .records(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecordsField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.records>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecordsFieldQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecordsFieldQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLiveQueryKey() {
  return ['live', '/live'] as const
}

export function getLiveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.get>>['error'], null>,
>(options?: Parameters<typeof client.live.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveQueryKey>
  >({
    queryKey: getLiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.live.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLive<
  TData = Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.live.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getScenariosItemTimingsQueryKey(
  options?: Parameters<typeof client.scenarios.itemTimings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenarios', '/scenarios/itemTimings', keyArgs] as const
}

export function getScenariosItemTimingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>['error'], null>,
>(options?: Parameters<typeof client.scenarios.itemTimings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScenariosItemTimingsQueryKey>
  >({
    queryKey: getScenariosItemTimingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scenarios.itemTimings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createScenariosItemTimings<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScenariosItemTimingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.itemTimings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScenariosItemTimingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getScenariosLaneRolesQueryKey(
  options?: Parameters<typeof client.scenarios.laneRoles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenarios', '/scenarios/laneRoles', keyArgs] as const
}

export function getScenariosLaneRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>['error'], null>,
>(options?: Parameters<typeof client.scenarios.laneRoles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScenariosLaneRolesQueryKey>
  >({
    queryKey: getScenariosLaneRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scenarios.laneRoles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createScenariosLaneRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScenariosLaneRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.laneRoles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScenariosLaneRolesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getScenariosMiscQueryKey(
  options?: Parameters<typeof client.scenarios.misc.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenarios', '/scenarios/misc', keyArgs] as const
}

export function getScenariosMiscQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.misc.get>>['error'], null>,
>(options?: Parameters<typeof client.scenarios.misc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScenariosMiscQueryKey>
  >({
    queryKey: getScenariosMiscQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scenarios.misc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createScenariosMisc<
  TData = Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.misc.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getScenariosMiscQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.misc.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScenariosMiscQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSchemaQueryKey() {
  return ['schema', '/schema'] as const
}

export function getSchemaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaQueryKey>
  >({
    queryKey: getSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConstantsResourceQueryKey(params: Parameters<typeof client.constants>[0]) {
  return ['constants', '/constants/{resource}', params] as const
}

export function getConstantsResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.constants>[0],
  options?: Parameters<ReturnType<typeof client.constants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConstantsResourceQueryKey>
  >({
    queryKey: getConstantsResourceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .constants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConstantsResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.constants>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConstantsResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.constants>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConstantsResourceQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
