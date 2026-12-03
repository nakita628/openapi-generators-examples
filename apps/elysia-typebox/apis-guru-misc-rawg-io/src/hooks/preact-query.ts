import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCreatorRolesKey() {
  return ['creator-roles'] as const
}

export function getCreatorsKey() {
  return ['creators'] as const
}

export function getDevelopersKey() {
  return ['developers'] as const
}

export function getGamesKey() {
  return ['games'] as const
}

export function getGenresKey() {
  return ['genres'] as const
}

export function getPlatformsKey() {
  return ['platforms'] as const
}

export function getPublishersKey() {
  return ['publishers'] as const
}

export function getStoresKey() {
  return ['stores'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getCreatorRolesQueryKey(
  options?: Parameters<(typeof client)['creator-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['creator-roles', '/creator-roles', keyArgs] as const
}

export function getCreatorRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['creator-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['creator-roles']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['creator-roles']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['creator-roles']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreatorRolesQueryKey>
  >({
    queryKey: getCreatorRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['creator-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCreatorRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['creator-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['creator-roles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['creator-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreatorRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['creator-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreatorRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreatorRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['creator-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['creator-roles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['creator-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreatorRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['creator-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreatorRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCreatorsQueryKey(options?: Parameters<typeof client.creators.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['creators', '/creators', keyArgs] as const
}

export function getCreatorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.creators.get>>['error'], null>,
>(options?: Parameters<typeof client.creators.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreatorsQueryKey>
  >({
    queryKey: getCreatorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.creators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCreators<
  TData = Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.creators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.creators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreatorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreators<
  TData = Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.creators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.creators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreatorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCreatorsIdQueryKey(params: Parameters<typeof client.creators>[0]) {
  return ['creators', '/creators/{id}', params] as const
}

export function getCreatorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.creators>[0],
  options?: Parameters<ReturnType<typeof client.creators>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreatorsIdQueryKey>
  >({
    queryKey: getCreatorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .creators(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCreatorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.creators>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreatorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.creators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreatorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreatorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.creators>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreatorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.creators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreatorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevelopersQueryKey(options?: Parameters<typeof client.developers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['developers', '/developers', keyArgs] as const
}

export function getDevelopersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developers.get>>['error'], null>,
>(options?: Parameters<typeof client.developers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevelopersQueryKey>
  >({
    queryKey: getDevelopersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.developers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDevelopers<
  TData = Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevelopersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevelopersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevelopers<
  TData = Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevelopersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevelopersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevelopersIdQueryKey(params: Parameters<typeof client.developers>[0]) {
  return ['developers', '/developers/{id}', params] as const
}

export function getDevelopersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.developers>[0],
  options?: Parameters<ReturnType<typeof client.developers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevelopersIdQueryKey>
  >({
    queryKey: getDevelopersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .developers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevelopersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.developers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevelopersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.developers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevelopersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevelopersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.developers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevelopersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.developers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevelopersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGamesQueryKey(options?: Parameters<typeof client.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games', keyArgs] as const
}

export function getGamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(options?: Parameters<typeof client.games.get>[0]) {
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
        fetch: { ...options?.fetch, signal },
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGames<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGamesGamePkAdditionsQueryKey(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['additions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/additions', params, keyArgs] as const
}

export function getGamesGamePkAdditionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['additions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesGamePkAdditionsQueryKey>
  >({
    queryKey: getGamesGamePkAdditionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .additions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesGamePkAdditions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkAdditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['additions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGamesGamePkAdditionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGamesGamePkAdditions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkAdditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['additions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGamesGamePkAdditionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGamesGamePkDevelopmentTeamQueryKey(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['development-team']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/development-team', params, keyArgs] as const
}

export function getGamesGamePkDevelopmentTeamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['development-team']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesGamePkDevelopmentTeamQueryKey>
  >({
    queryKey: getGamesGamePkDevelopmentTeamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        ['development-team'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesGamePkDevelopmentTeam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkDevelopmentTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['development-team']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGamesGamePkDevelopmentTeamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGamesGamePkDevelopmentTeam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkDevelopmentTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['development-team']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGamesGamePkDevelopmentTeamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGamesGamePkGameSeriesQueryKey(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['game-series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/game-series', params, keyArgs] as const
}

export function getGamesGamePkGameSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['game-series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesGamePkGameSeriesQueryKey>
  >({
    queryKey: getGamesGamePkGameSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        ['game-series'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesGamePkGameSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkGameSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['game-series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGamesGamePkGameSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGamesGamePkGameSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkGameSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['game-series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGamesGamePkGameSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGamesGamePkParentGamesQueryKey(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['parent-games']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/parent-games', params, keyArgs] as const
}

export function getGamesGamePkParentGamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['parent-games']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesGamePkParentGamesQueryKey>
  >({
    queryKey: getGamesGamePkParentGamesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        ['parent-games'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesGamePkParentGames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkParentGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['parent-games']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGamesGamePkParentGamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGamesGamePkParentGames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkParentGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['parent-games']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGamesGamePkParentGamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGamesGamePkScreenshotsQueryKey(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['screenshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/screenshots', params, keyArgs] as const
}

export function getGamesGamePkScreenshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['screenshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesGamePkScreenshotsQueryKey>
  >({
    queryKey: getGamesGamePkScreenshotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .screenshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesGamePkScreenshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkScreenshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['screenshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGamesGamePkScreenshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGamesGamePkScreenshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkScreenshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['screenshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGamesGamePkScreenshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGamesGamePkStoresQueryKey(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/stores', params, keyArgs] as const
}

export function getGamesGamePkStoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['stores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesGamePkStoresQueryKey>
  >({
    queryKey: getGamesGamePkStoresQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .stores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesGamePkStores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesGamePkStoresQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesGamePkStores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesGamePkStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesGamePkStoresQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGamesIdQueryKey(params: Parameters<typeof client.games>[0]) {
  return ['games', '/games/{id}', params] as const
}

export function getGamesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.games>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.games>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesIdQueryKey>
  >({
    queryKey: getGamesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.games>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.games>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGamesIdAchievementsQueryKey(params: Parameters<typeof client.games>[0]) {
  return ['games', '/games/{id}/achievements', params] as const
}

export function getGamesIdAchievementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['achievements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesIdAchievementsQueryKey>
  >({
    queryKey: getGamesIdAchievementsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .achievements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesIdAchievements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdAchievementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['achievements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGamesIdAchievementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGamesIdAchievements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdAchievementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['achievements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGamesIdAchievementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGamesIdMoviesQueryKey(params: Parameters<typeof client.games>[0]) {
  return ['games', '/games/{id}/movies', params] as const
}

export function getGamesIdMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['movies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesIdMoviesQueryKey>
  >({
    queryKey: getGamesIdMoviesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesIdMoviesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesIdMoviesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGamesIdRedditQueryKey(params: Parameters<typeof client.games>[0]) {
  return ['games', '/games/{id}/reddit', params] as const
}

export function getGamesIdRedditQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['reddit']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesIdRedditQueryKey>
  >({
    queryKey: getGamesIdRedditQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .reddit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesIdReddit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdRedditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['reddit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesIdRedditQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesIdReddit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdRedditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['reddit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesIdRedditQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGamesIdSuggestedQueryKey(params: Parameters<typeof client.games>[0]) {
  return ['games', '/games/{id}/suggested', params] as const
}

export function getGamesIdSuggestedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['suggested']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesIdSuggestedQueryKey>
  >({
    queryKey: getGamesIdSuggestedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .suggested.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesIdSuggested<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdSuggestedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['suggested']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesIdSuggestedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesIdSuggested<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdSuggestedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['suggested']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesIdSuggestedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGamesIdTwitchQueryKey(params: Parameters<typeof client.games>[0]) {
  return ['games', '/games/{id}/twitch', params] as const
}

export function getGamesIdTwitchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['twitch']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesIdTwitchQueryKey>
  >({
    queryKey: getGamesIdTwitchQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .twitch.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesIdTwitch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdTwitchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['twitch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesIdTwitchQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesIdTwitch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdTwitchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['twitch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesIdTwitchQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGamesIdYoutubeQueryKey(params: Parameters<typeof client.games>[0]) {
  return ['games', '/games/{id}/youtube', params] as const
}

export function getGamesIdYoutubeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: Parameters<ReturnType<typeof client.games>['youtube']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesIdYoutubeQueryKey>
  >({
    queryKey: getGamesIdYoutubeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .games(params)
        .youtube.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGamesIdYoutube<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdYoutubeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['youtube']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGamesIdYoutubeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGamesIdYoutube<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGamesIdYoutubeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['youtube']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGamesIdYoutubeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGenresQueryKey(options?: Parameters<typeof client.genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres', keyArgs] as const
}

export function getGenresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.get>>['error'], null>,
>(options?: Parameters<typeof client.genres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresQueryKey>
  >({
    queryKey: getGenresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGenres<
  TData = Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenres<
  TData = Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGenresIdQueryKey(params: Parameters<typeof client.genres>[0]) {
  return ['genres', '/genres/{id}', params] as const
}

export function getGenresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genres>[0],
  options?: Parameters<ReturnType<typeof client.genres>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresIdQueryKey>
  >({
    queryKey: getGenresIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .genres(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenresIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenresIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformsQueryKey(options?: Parameters<typeof client.platforms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platforms', '/platforms', keyArgs] as const
}

export function getPlatformsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platforms.get>>['error'], null>,
>(options?: Parameters<typeof client.platforms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformsQueryKey>
  >({
    queryKey: getPlatformsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platforms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlatforms<
  TData = Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platforms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platforms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatforms<
  TData = Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platforms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platforms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformsListsParentsQueryKey(
  options?: Parameters<typeof client.platforms.lists.parents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platforms', '/platforms/lists/parents', keyArgs] as const
}

export function getPlatformsListsParentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platforms.lists.parents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platforms.lists.parents.get>>['error'], null>,
>(options?: Parameters<typeof client.platforms.lists.parents.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platforms.lists.parents.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformsListsParentsQueryKey>
  >({
    queryKey: getPlatformsListsParentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platforms.lists.parents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformsListsParents<
  TData = Extract<
    Awaited<ReturnType<typeof client.platforms.lists.parents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platforms.lists.parents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platforms.lists.parents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformsListsParentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platforms.lists.parents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformsListsParentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformsListsParents<
  TData = Extract<
    Awaited<ReturnType<typeof client.platforms.lists.parents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platforms.lists.parents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platforms.lists.parents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformsListsParentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platforms.lists.parents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformsListsParentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformsIdQueryKey(params: Parameters<typeof client.platforms>[0]) {
  return ['platforms', '/platforms/{id}', params] as const
}

export function getPlatformsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.platforms>[0],
  options?: Parameters<ReturnType<typeof client.platforms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformsIdQueryKey>
  >({
    queryKey: getPlatformsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .platforms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.platforms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platforms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.platforms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platforms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPublishersQueryKey(options?: Parameters<typeof client.publishers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['publishers', '/publishers', keyArgs] as const
}

export function getPublishersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publishers.get>>['error'], null>,
>(options?: Parameters<typeof client.publishers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublishersQueryKey>
  >({
    queryKey: getPublishersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.publishers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePublishers<
  TData = Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publishers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPublishersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publishers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPublishersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePublishers<
  TData = Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publishers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPublishersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publishers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPublishersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPublishersIdQueryKey(params: Parameters<typeof client.publishers>[0]) {
  return ['publishers', '/publishers/{id}', params] as const
}

export function getPublishersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.publishers>[0],
  options?: Parameters<ReturnType<typeof client.publishers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublishersIdQueryKey>
  >({
    queryKey: getPublishersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .publishers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePublishersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.publishers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublishersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publishers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPublishersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePublishersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.publishers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublishersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publishers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPublishersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoresQueryKey(options?: Parameters<typeof client.stores.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stores', '/stores', keyArgs] as const
}

export function getStoresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(options?: Parameters<typeof client.stores.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoresQueryKey>
  >({
    queryKey: getStoresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStores<
  TData = Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStores<
  TData = Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoresIdQueryKey(params: Parameters<typeof client.stores>[0]) {
  return ['stores', '/stores/{id}', params] as const
}

export function getStoresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: Parameters<ReturnType<typeof client.stores>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoresIdQueryKey>
  >({
    queryKey: getStoresIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stores(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoresIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoresIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsIdQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{id}', params] as const
}

export function getTagsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsIdQueryKey>
  >({
    queryKey: getTagsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
