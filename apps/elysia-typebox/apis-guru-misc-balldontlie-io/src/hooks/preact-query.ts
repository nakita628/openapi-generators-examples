import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1GamesQueryKey(options?: Parameters<typeof client.api.v1.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/games', keyArgs] as const
}

export function getApiV1GamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.games.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.games.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.games.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GamesQueryKey>
  >({
    queryKey: getApiV1GamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Games<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1GamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Games<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1GamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1Games32881QueryKey() {
  return ['api', '/api/v1/games/32881'] as const
}

export function getApiV1Games32881QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.games)['32881']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1Games32881QueryKey>
  >({
    queryKey: getApiV1Games32881QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.games['32881'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Games32881<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1Games32881QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.games)['32881']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1Games32881QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Games32881<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.games)['32881']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1Games32881QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.games)['32881']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1Games32881QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1PlayersQueryKey(options?: Parameters<typeof client.api.v1.players.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/players', keyArgs] as const
}

export function getApiV1PlayersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.players.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.players.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.players.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PlayersQueryKey>
  >({
    queryKey: getApiV1PlayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Players<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Players<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PlayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1Players237QueryKey() {
  return ['api', '/api/v1/players/237'] as const
}

export function getApiV1Players237QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.players)['237']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1Players237QueryKey>
  >({
    queryKey: getApiV1Players237QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.players['237'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Players237<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1Players237QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.players)['237']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1Players237QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Players237<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.players)['237']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1Players237QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.players)['237']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1Players237QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1StatsQueryKey(options?: Parameters<typeof client.api.v1.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/stats', keyArgs] as const
}

export function getApiV1StatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatsQueryKey>
  >({
    queryKey: getApiV1StatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Stats<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1StatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Stats<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1StatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1TeamsQueryKey() {
  return ['api', '/api/v1/teams'] as const
}

export function getApiV1TeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TeamsQueryKey>
  >({
    queryKey: getApiV1TeamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Teams<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1TeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Teams<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1TeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1Teams1QueryKey() {
  return ['api', '/api/v1/teams/1'] as const
}

export function getApiV1Teams1QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api.v1.teams)['1']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1Teams1QueryKey>
  >({
    queryKey: getApiV1Teams1QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.teams['1'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Teams1<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1Teams1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.teams)['1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1Teams1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Teams1<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.teams)['1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1Teams1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.teams)['1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1Teams1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
