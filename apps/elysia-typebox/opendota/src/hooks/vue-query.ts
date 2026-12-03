import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getMatchesMatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.matches>[0]>,
) {
  return ['matches', '/matches/{match_id}', toValue(params)] as const
}

export function getMatchesMatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.matches>['get']>[0],
) {
  return {
    queryKey: computed(() => getMatchesMatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .matches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMatchesMatchId<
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
          ReturnType<typeof getMatchesMatchIdQueryKey>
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
      queryKey: computed(() => getMatchesMatchIdQueryKey(params)),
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

export function getPlayersAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
) {
  return ['players', '/players/{account_id}', toValue(params)] as const
}

export function getPlayersAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlayersAccountId<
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
          ReturnType<typeof getPlayersAccountIdQueryKey>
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
      queryKey: computed(() => getPlayersAccountIdQueryKey(params)),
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

export function getPlayersAccountIdWlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['wl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/wl', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdWlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['wl']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdWlQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .wl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdWlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['wl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdWlQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .wl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdRecentMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
) {
  return ['players', '/players/{account_id}/recentMatches', toValue(params)] as const
}

export function getPlayersAccountIdRecentMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['recentMatches']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdRecentMatchesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .recentMatches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['recentMatches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdRecentMatchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdRecentMatchesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .recentMatches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/matches', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdMatchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
          ReturnType<typeof getPlayersAccountIdMatchesQueryKey>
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
      queryKey: computed(() => getPlayersAccountIdMatchesQueryKey(params, clientOptions)),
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

export function getPlayersAccountIdHeroesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['heroes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/heroes', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdHeroesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['heroes']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdHeroesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .heroes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['heroes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdHeroesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdHeroesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .heroes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdPeersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['peers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/peers', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdPeersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['peers']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdPeersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .peers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['peers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdPeersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdPeersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .peers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdProsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['pros']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/pros', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdProsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['pros']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdProsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .pros.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['pros']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdProsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdProsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .pros.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdTotalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['totals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/totals', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdTotalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['totals']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdTotalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .totals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['totals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdTotalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdTotalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .totals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdCountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['counts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/counts', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdCountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['counts']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdCountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .counts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['counts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdCountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdCountsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .counts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdHistogramsFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.players>['histograms']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'players',
    '/players/{account_id}/histograms/{field}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPlayersAccountIdHistogramsFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.players>['histograms']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdHistogramsFieldQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .histograms(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.players>['histograms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.players>['histograms']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdHistogramsFieldQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPlayersAccountIdHistogramsFieldQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .histograms(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdWardmapQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['wardmap']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/wardmap', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdWardmapQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['wardmap']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdWardmapQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .wardmap.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wardmap']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdWardmapQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdWardmapQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .wardmap.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdWordcloudQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['wordcloud']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players/{account_id}/wordcloud', toValue(params), keyArgs] as const
}

export function getPlayersAccountIdWordcloudQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['wordcloud']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdWordcloudQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .wordcloud.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['wordcloud']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdWordcloudQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdWordcloudQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .wordcloud.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
) {
  return ['players', '/players/{account_id}/ratings', toValue(params)] as const
}

export function getPlayersAccountIdRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['ratings']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdRatingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['ratings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdRatingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdRatingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlayersAccountIdRankingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
) {
  return ['players', '/players/{account_id}/rankings', toValue(params)] as const
}

export function getPlayersAccountIdRankingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['rankings']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersAccountIdRankingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .rankings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['rankings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersAccountIdRankingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlayersAccountIdRankingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .rankings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>) {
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
      const { data, error } = await client.players(toValue(params)).refresh.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTopPlayersQueryOptions(options?: Parameters<typeof client.topPlayers.get>[0]) {
  return {
    queryKey: getTopPlayersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.topPlayers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topPlayers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.topPlayers.get>>, { error: null }>['data'],
          ReturnType<typeof getTopPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topPlayers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopPlayersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.topPlayers.get({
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

export function getProPlayersQueryKey() {
  return ['proPlayers', '/proPlayers'] as const
}

export function getProPlayersQueryOptions(options?: Parameters<typeof client.proPlayers.get>[0]) {
  return {
    queryKey: getProPlayersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.proPlayers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proPlayers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.proPlayers.get>>, { error: null }>['data'],
          ReturnType<typeof getProPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proPlayers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProPlayersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.proPlayers.get({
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

export function getProMatchesQueryKey(options?: Parameters<typeof client.proMatches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proMatches', '/proMatches', keyArgs] as const
}

export function getProMatchesQueryOptions(options?: Parameters<typeof client.proMatches.get>[0]) {
  return {
    queryKey: getProMatchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.proMatches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProMatches<
  TData = Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.proMatches.get>>, { error: null }>['data'],
          ReturnType<typeof getProMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProMatchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.proMatches.get({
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

export function getPublicMatchesQueryKey(options?: Parameters<typeof client.publicMatches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['publicMatches', '/publicMatches', keyArgs] as const
}

export function getPublicMatchesQueryOptions(
  options?: Parameters<typeof client.publicMatches.get>[0],
) {
  return {
    queryKey: getPublicMatchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.publicMatches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePublicMatches<
  TData = Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publicMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.publicMatches.get>>, { error: null }>['data'],
          ReturnType<typeof getPublicMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publicMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPublicMatchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.publicMatches.get({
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

export function getParsedMatchesQueryKey(options?: Parameters<typeof client.parsedMatches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parsedMatches', '/parsedMatches', keyArgs] as const
}

export function getParsedMatchesQueryOptions(
  options?: Parameters<typeof client.parsedMatches.get>[0],
) {
  return {
    queryKey: getParsedMatchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.parsedMatches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useParsedMatches<
  TData = Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parsedMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.parsedMatches.get>>, { error: null }>['data'],
          ReturnType<typeof getParsedMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.parsedMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getParsedMatchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.parsedMatches.get({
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

export function getExplorerQueryKey(options?: Parameters<typeof client.explorer.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['explorer', '/explorer', keyArgs] as const
}

export function getExplorerQueryOptions(options?: Parameters<typeof client.explorer.get>[0]) {
  return {
    queryKey: getExplorerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.explorer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExplorer<
  TData = Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.explorer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.explorer.get>>, { error: null }>['data'],
          ReturnType<typeof getExplorerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.explorer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExplorerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.explorer.get({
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

export function getMetadataQueryKey() {
  return ['metadata', '/metadata'] as const
}

export function getMetadataQueryOptions(options?: Parameters<typeof client.metadata.get>[0]) {
  return {
    queryKey: getMetadataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
          ReturnType<typeof getMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetadataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.get({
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

export function getDistributionsQueryKey() {
  return ['distributions', '/distributions'] as const
}

export function getDistributionsQueryOptions(
  options?: Parameters<typeof client.distributions.get>[0],
) {
  return {
    queryKey: getDistributionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.distributions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDistributions<
  TData = Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
          ReturnType<typeof getDistributionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.distributions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDistributionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.distributions.get({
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

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions(options: Parameters<typeof client.search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.get({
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

export function getBenchmarksQueryKey(options: Parameters<typeof client.benchmarks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benchmarks', '/benchmarks', keyArgs] as const
}

export function getBenchmarksQueryOptions(options: Parameters<typeof client.benchmarks.get>[0]) {
  return {
    queryKey: getBenchmarksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benchmarks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBenchmarks<
  TData = Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benchmarks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.benchmarks.get>>, { error: null }>['data'],
          ReturnType<typeof getBenchmarksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.benchmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenchmarksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benchmarks.get({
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getRequestJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
) {
  return ['request', '/request/{jobId}', toValue(params)] as const
}

export function getRequestJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  options?: Parameters<ReturnType<typeof client.request>['get']>[0],
) {
  return {
    queryKey: computed(() => getRequestJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .request(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRequestJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequestJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRequestJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .request(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRequestMatchIdMutationKey() {
  return ['request', '/request/{match_id}', 'POST'] as const
}

export function getPostRequestMatchIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>) {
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
      const { data, error } = await client.request(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRequestMatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getFindMatchesQueryOptions(options?: Parameters<typeof client.findMatches.get>[0]) {
  return {
    queryKey: getFindMatchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.findMatches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFindMatches<
  TData = Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findMatches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.findMatches.get>>, { error: null }>['data'],
          ReturnType<typeof getFindMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.findMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFindMatchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.findMatches.get({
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

export function getHeroesQueryKey() {
  return ['heroes', '/heroes'] as const
}

export function getHeroesQueryOptions(options?: Parameters<typeof client.heroes.get>[0]) {
  return {
    queryKey: getHeroesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.heroes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeroes<
  TData = Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.heroes.get>>, { error: null }>['data'],
          ReturnType<typeof getHeroesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heroes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeroesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.heroes.get({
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

export function getHeroStatsQueryKey() {
  return ['heroStats', '/heroStats'] as const
}

export function getHeroStatsQueryOptions(options?: Parameters<typeof client.heroStats.get>[0]) {
  return {
    queryKey: getHeroStatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.heroStats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeroStats<
  TData = Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heroStats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.heroStats.get>>, { error: null }>['data'],
          ReturnType<typeof getHeroStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heroStats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeroStatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.heroStats.get({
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

export function getHeroesHeroIdMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
) {
  return ['heroes', '/heroes/{hero_id}/matches', toValue(params)] as const
}

export function getHeroesHeroIdMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: Parameters<ReturnType<typeof client.heroes>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getHeroesHeroIdMatchesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .heroes(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['matches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeroesHeroIdMatchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHeroesHeroIdMatchesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .heroes(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeroesHeroIdMatchupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
) {
  return ['heroes', '/heroes/{hero_id}/matchups', toValue(params)] as const
}

export function getHeroesHeroIdMatchupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: Parameters<ReturnType<typeof client.heroes>['matchups']['get']>[0],
) {
  return {
    queryKey: computed(() => getHeroesHeroIdMatchupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .heroes(toValue(params))
        .matchups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['matchups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeroesHeroIdMatchupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHeroesHeroIdMatchupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .heroes(toValue(params))
          .matchups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeroesHeroIdDurationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
) {
  return ['heroes', '/heroes/{hero_id}/durations', toValue(params)] as const
}

export function getHeroesHeroIdDurationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: Parameters<ReturnType<typeof client.heroes>['durations']['get']>[0],
) {
  return {
    queryKey: computed(() => getHeroesHeroIdDurationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .heroes(toValue(params))
        .durations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['durations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeroesHeroIdDurationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHeroesHeroIdDurationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .heroes(toValue(params))
          .durations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeroesHeroIdPlayersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
) {
  return ['heroes', '/heroes/{hero_id}/players', toValue(params)] as const
}

export function getHeroesHeroIdPlayersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: Parameters<ReturnType<typeof client.heroes>['players']['get']>[0],
) {
  return {
    queryKey: computed(() => getHeroesHeroIdPlayersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .heroes(toValue(params))
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['players']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeroesHeroIdPlayersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHeroesHeroIdPlayersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .heroes(toValue(params))
          .players.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeroesHeroIdItemPopularityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
) {
  return ['heroes', '/heroes/{hero_id}/itemPopularity', toValue(params)] as const
}

export function getHeroesHeroIdItemPopularityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: Parameters<ReturnType<typeof client.heroes>['itemPopularity']['get']>[0],
) {
  return {
    queryKey: computed(() => getHeroesHeroIdItemPopularityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .heroes(toValue(params))
        .itemPopularity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.heroes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.heroes>['itemPopularity']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeroesHeroIdItemPopularityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHeroesHeroIdItemPopularityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .heroes(toValue(params))
          .itemPopularity.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaguesQueryKey() {
  return ['leagues', '/leagues'] as const
}

export function getLeaguesQueryOptions(options?: Parameters<typeof client.leagues.get>[0]) {
  return {
    queryKey: getLeaguesQueryKey(),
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
      queryKey: getLeaguesQueryKey(),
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

export function getLeaguesLeagueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
) {
  return ['leagues', '/leagues/{league_id}', toValue(params)] as const
}

export function getLeaguesLeagueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLeaguesLeagueId<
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
          ReturnType<typeof getLeaguesLeagueIdQueryKey>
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
      queryKey: computed(() => getLeaguesLeagueIdQueryKey(params)),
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

export function getLeaguesLeagueIdMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
) {
  return ['leagues', '/leagues/{league_id}/matches', toValue(params)] as const
}

export function getLeaguesLeagueIdMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdMatchesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
          ReturnType<typeof getLeaguesLeagueIdMatchesQueryKey>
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
      queryKey: computed(() => getLeaguesLeagueIdMatchesQueryKey(params)),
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

export function getLeaguesLeagueIdMatchIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
) {
  return ['leagues', '/leagues/{league_id}/matchIds', toValue(params)] as const
}

export function getLeaguesLeagueIdMatchIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['matchIds']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdMatchIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .matchIds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['matchIds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdMatchIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaguesLeagueIdMatchIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .matchIds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaguesLeagueIdTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
) {
  return ['leagues', '/leagues/{league_id}/teams', toValue(params)] as const
}

export function getLeaguesLeagueIdTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: Parameters<ReturnType<typeof client.leagues>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaguesLeagueIdTeamsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .leagues(toValue(params))
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.leagues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.leagues>['teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaguesLeagueIdTeamsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaguesLeagueIdTeamsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .leagues(toValue(params))
          .teams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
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

export function getTeamsTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{team_id}', toValue(params)] as const
}

export function getTeamsTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamId<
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
          ReturnType<typeof getTeamsTeamIdQueryKey>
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
      queryKey: computed(() => getTeamsTeamIdQueryKey(params)),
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

export function getTeamsTeamIdMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{team_id}/matches', toValue(params)] as const
}

export function getTeamsTeamIdMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdMatchesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
          ReturnType<typeof getTeamsTeamIdMatchesQueryKey>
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
      queryKey: computed(() => getTeamsTeamIdMatchesQueryKey(params)),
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

export function getTeamsTeamIdPlayersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{team_id}/players', toValue(params)] as const
}

export function getTeamsTeamIdPlayersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['players']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdPlayersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['players']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdPlayersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .players.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsTeamIdHeroesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{team_id}/heroes', toValue(params)] as const
}

export function getTeamsTeamIdHeroesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['heroes']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdHeroesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .heroes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['heroes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdHeroesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['heroes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdHeroesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .heroes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecordsFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
) {
  return ['records', '/records/{field}', toValue(params)] as const
}

export function getRecordsFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: Parameters<ReturnType<typeof client.records>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecordsFieldQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .records(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecordsField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecordsFieldQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecordsFieldQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .records(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLiveQueryKey() {
  return ['live', '/live'] as const
}

export function getLiveQueryOptions(options?: Parameters<typeof client.live.get>[0]) {
  return {
    queryKey: getLiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.live.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLive<
  TData = Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.live.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.live.get>>, { error: null }>['data'],
          ReturnType<typeof getLiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.live.get({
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

export function getScenariosItemTimingsQueryKey(
  options?: Parameters<typeof client.scenarios.itemTimings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenarios', '/scenarios/itemTimings', keyArgs] as const
}

export function getScenariosItemTimingsQueryOptions(
  options?: Parameters<typeof client.scenarios.itemTimings.get>[0],
) {
  return {
    queryKey: getScenariosItemTimingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scenarios.itemTimings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.scenarios.itemTimings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScenariosItemTimingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.itemTimings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScenariosItemTimingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scenarios.itemTimings.get({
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

export function getScenariosLaneRolesQueryKey(
  options?: Parameters<typeof client.scenarios.laneRoles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenarios', '/scenarios/laneRoles', keyArgs] as const
}

export function getScenariosLaneRolesQueryOptions(
  options?: Parameters<typeof client.scenarios.laneRoles.get>[0],
) {
  return {
    queryKey: getScenariosLaneRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scenarios.laneRoles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.scenarios.laneRoles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScenariosLaneRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.laneRoles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScenariosLaneRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scenarios.laneRoles.get({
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

export function getScenariosMiscQueryKey(
  options?: Parameters<typeof client.scenarios.misc.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenarios', '/scenarios/misc', keyArgs] as const
}

export function getScenariosMiscQueryOptions(
  options?: Parameters<typeof client.scenarios.misc.get>[0],
) {
  return {
    queryKey: getScenariosMiscQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scenarios.misc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScenariosMisc<
  TData = Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenarios.misc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.scenarios.misc.get>>, { error: null }>['data'],
          ReturnType<typeof getScenariosMiscQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenarios.misc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScenariosMiscQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scenarios.misc.get({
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

export function getSchemaQueryKey() {
  return ['schema', '/schema'] as const
}

export function getSchemaQueryOptions(options?: Parameters<typeof client.schema.get>[0]) {
  return {
    queryKey: getSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
          ReturnType<typeof getSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schema.get({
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

export function getConstantsResourceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.constants>[0]>,
) {
  return ['constants', '/constants/{resource}', toValue(params)] as const
}

export function getConstantsResourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.constants>[0]>,
  options?: Parameters<ReturnType<typeof client.constants>['get']>[0],
) {
  return {
    queryKey: computed(() => getConstantsResourceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .constants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConstantsResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.constants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.constants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConstantsResourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.constants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConstantsResourceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .constants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
