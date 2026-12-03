import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function useMatchesMatchId<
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
        ReturnType<typeof getMatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMatchesMatchIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMatchesMatchId<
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
        ReturnType<typeof getMatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMatchesMatchIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayersAccountId<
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
        ReturnType<typeof getPlayersAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlayersAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayersAccountId<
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
        ReturnType<typeof getPlayersAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlayersAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayersAccountIdWl<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdWlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlayersAccountIdWlQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdWl<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdWlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlayersAccountIdWlQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePlayersAccountIdRecentMatches<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdRecentMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['recentMatches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdRecentMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdRecentMatches<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdRecentMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['recentMatches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdRecentMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdMatches<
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
        ReturnType<typeof getPlayersAccountIdMatchesQueryKey>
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
      ...getPlayersAccountIdMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdMatches<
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
        ReturnType<typeof getPlayersAccountIdMatchesQueryKey>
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
      ...getPlayersAccountIdMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdHeroes<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdHeroesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['heroes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdHeroesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdHeroes<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdHeroesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['heroes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdHeroesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdPeers<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdPeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['peers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdPeersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdPeers<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdPeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['peers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdPeersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdPros<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdProsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['pros']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdProsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdPros<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdProsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['pros']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdProsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdTotals<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['totals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdTotalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdTotals<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['totals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdTotalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdCounts<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdCountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdCounts<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdCountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdHistogramsField<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdHistogramsFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdHistogramsFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdHistogramsField<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdHistogramsFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdHistogramsFieldQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdWardmap<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdWardmapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wardmap']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdWardmapQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdWardmap<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdWardmapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wardmap']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdWardmapQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdWordcloud<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdWordcloudQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wordcloud']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdWordcloudQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdWordcloud<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdWordcloudQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wordcloud']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdWordcloudQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdRatings<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdRatingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdRatings<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdRatingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePlayersAccountIdRankings<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdRankingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['rankings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlayersAccountIdRankingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlayersAccountIdRankings<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersAccountIdRankingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['rankings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlayersAccountIdRankingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostPlayersAccountIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.players>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlayersAccountIdRefreshMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTopPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topPlayers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topPlayers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTopPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topPlayers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topPlayers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTopPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useProPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proPlayers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proPlayers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proPlayers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proPlayers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProPlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useProMatches<
  TData = Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProMatches<
  TData = Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePublicMatches<
  TData = Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publicMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPublicMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publicMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPublicMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePublicMatches<
  TData = Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publicMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPublicMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publicMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPublicMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useParsedMatches<
  TData = Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parsedMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getParsedMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.parsedMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getParsedMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseParsedMatches<
  TData = Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parsedMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getParsedMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.parsedMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getParsedMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useExplorer<
  TData = Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.explorer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExplorerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.explorer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExplorerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExplorer<
  TData = Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.explorer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExplorerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.explorer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExplorerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDistributions<
  TData = Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDistributionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.distributions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistributionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistributions<
  TData = Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDistributionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.distributions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistributionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function useBenchmarks<
  TData = Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benchmarks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBenchmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.benchmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBenchmarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenchmarks<
  TData = Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benchmarks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBenchmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.benchmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBenchmarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRequestJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRequestJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRequestJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRequestJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostRequestMatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRequestMatchIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useFindMatches<
  TData = Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFindMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.findMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFindMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFindMatches<
  TData = Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFindMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.findMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFindMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useHeroes<
  TData = Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heroes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeroesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeroes<
  TData = Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heroes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeroesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useHeroStats<
  TData = Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroStats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeroStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heroStats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeroStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeroStats<
  TData = Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroStats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeroStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heroStats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeroStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useHeroesHeroIdMatches<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeroesHeroIdMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeroesHeroIdMatches<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeroesHeroIdMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useHeroesHeroIdMatchups<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdMatchupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['matchups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeroesHeroIdMatchupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeroesHeroIdMatchups<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdMatchupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['matchups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeroesHeroIdMatchupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useHeroesHeroIdDurations<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdDurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['durations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeroesHeroIdDurationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeroesHeroIdDurations<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdDurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['durations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeroesHeroIdDurationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useHeroesHeroIdPlayers<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeroesHeroIdPlayersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeroesHeroIdPlayers<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeroesHeroIdPlayersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useHeroesHeroIdItemPopularity<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdItemPopularityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['itemPopularity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeroesHeroIdItemPopularityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeroesHeroIdItemPopularity<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeroesHeroIdItemPopularityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.heroes>['itemPopularity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeroesHeroIdItemPopularityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueId<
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
        ReturnType<typeof getLeaguesLeagueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLeaguesLeagueIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueId<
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
        ReturnType<typeof getLeaguesLeagueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLeaguesLeagueIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLeaguesLeagueIdMatches<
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
        ReturnType<typeof getLeaguesLeagueIdMatchesQueryKey>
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
      ...getLeaguesLeagueIdMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdMatches<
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
        ReturnType<typeof getLeaguesLeagueIdMatchesQueryKey>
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
      ...getLeaguesLeagueIdMatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueIdMatchIds<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdMatchIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matchIds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdMatchIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdMatchIds<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdMatchIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['matchIds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdMatchIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLeaguesLeagueIdTeams<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaguesLeagueIdTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaguesLeagueIdTeams<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaguesLeagueIdTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.leagues>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaguesLeagueIdTeamsQueryOptions<TData, TError>(params, clientOptions),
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

export function useTeamsTeamId<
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
        ReturnType<typeof getTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamId<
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
        ReturnType<typeof getTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTeamsTeamIdMatches<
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
        ReturnType<typeof getTeamsTeamIdMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdMatchesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdMatches<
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
        ReturnType<typeof getTeamsTeamIdMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdMatchesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTeamsTeamIdPlayers<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdPlayersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdPlayers<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdPlayersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTeamsTeamIdHeroes<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdHeroesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['heroes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdHeroesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdHeroes<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdHeroesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['heroes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdHeroesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRecordsField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecordsFieldQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecordsField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecordsFieldQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLive<
  TData = Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLive<
  TData = Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useScenariosItemTimings<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScenariosItemTimingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.itemTimings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScenariosItemTimingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScenariosItemTimings<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScenariosItemTimingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.itemTimings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScenariosItemTimingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useScenariosLaneRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScenariosLaneRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.laneRoles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScenariosLaneRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScenariosLaneRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScenariosLaneRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.laneRoles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScenariosLaneRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useScenariosMisc<
  TData = Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.misc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScenariosMiscQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.misc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScenariosMiscQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScenariosMisc<
  TData = Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.misc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScenariosMiscQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.misc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScenariosMiscQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useConstantsResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.constants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConstantsResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.constants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConstantsResourceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConstantsResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.constants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConstantsResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.constants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConstantsResourceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
