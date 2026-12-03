import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCreatorRolesQueryOptions(
  options?: Parameters<(typeof client)['creator-roles']['get']>[0],
) {
  return {
    queryKey: getCreatorRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['creator-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['creator-roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['creator-roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreatorRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['creator-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCreatorRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['creator-roles'].get({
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

export function getCreatorsQueryKey(options?: Parameters<typeof client.creators.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['creators', '/creators', keyArgs] as const
}

export function getCreatorsQueryOptions(options?: Parameters<typeof client.creators.get>[0]) {
  return {
    queryKey: getCreatorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.creators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCreators<
  TData = Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.creators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.creators.get>>, { error: null }>['data'],
          ReturnType<typeof getCreatorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.creators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCreatorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.creators.get({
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

export function getCreatorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.creators>[0]>,
) {
  return ['creators', '/creators/{id}', toValue(params)] as const
}

export function getCreatorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.creators>[0]>,
  options?: Parameters<ReturnType<typeof client.creators>['get']>[0],
) {
  return {
    queryKey: computed(() => getCreatorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .creators(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCreatorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creators>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.creators>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreatorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.creators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCreatorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .creators(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDevelopersQueryKey(options?: Parameters<typeof client.developers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['developers', '/developers', keyArgs] as const
}

export function getDevelopersQueryOptions(options?: Parameters<typeof client.developers.get>[0]) {
  return {
    queryKey: getDevelopersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.developers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDevelopers<
  TData = Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
          ReturnType<typeof getDevelopersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDevelopersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.developers.get({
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

export function getDevelopersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
) {
  return ['developers', '/developers/{id}', toValue(params)] as const
}

export function getDevelopersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
  options?: Parameters<ReturnType<typeof client.developers>['get']>[0],
) {
  return {
    queryKey: computed(() => getDevelopersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .developers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDevelopersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDevelopersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.developers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDevelopersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .developers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesQueryKey(options?: Parameters<typeof client.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games', keyArgs] as const
}

export function getGamesQueryOptions(options?: Parameters<typeof client.games.get>[0]) {
  return {
    queryKey: getGamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGames<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.get({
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

export function getGamesGamePkAdditionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['additions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/additions', toValue(params), keyArgs] as const
}

export function getGamesGamePkAdditionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['additions']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesGamePkAdditionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .additions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['additions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesGamePkAdditionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGamesGamePkAdditionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .additions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesGamePkDevelopmentTeamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['development-team']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/development-team', toValue(params), keyArgs] as const
}

export function getGamesGamePkDevelopmentTeamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['development-team']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesGamePkDevelopmentTeamQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        ['development-team'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['development-team']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesGamePkDevelopmentTeamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGamesGamePkDevelopmentTeamQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          ['development-team'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesGamePkGameSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['game-series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/game-series', toValue(params), keyArgs] as const
}

export function getGamesGamePkGameSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['game-series']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesGamePkGameSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        ['game-series'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['game-series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesGamePkGameSeriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGamesGamePkGameSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          ['game-series'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesGamePkParentGamesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['parent-games']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/parent-games', toValue(params), keyArgs] as const
}

export function getGamesGamePkParentGamesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['parent-games']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesGamePkParentGamesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        ['parent-games'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['parent-games']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesGamePkParentGamesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGamesGamePkParentGamesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          ['parent-games'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesGamePkScreenshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['screenshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/screenshots', toValue(params), keyArgs] as const
}

export function getGamesGamePkScreenshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['screenshots']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesGamePkScreenshotsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .screenshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['screenshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesGamePkScreenshotsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGamesGamePkScreenshotsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .screenshots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesGamePkStoresQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/{game_pk}/stores', toValue(params), keyArgs] as const
}

export function getGamesGamePkStoresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['stores']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesGamePkStoresQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .stores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['stores']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesGamePkStoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesGamePkStoresQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .stores.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>) {
  return ['games', '/games/{id}', toValue(params)] as const
}

export function getGamesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.games>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesIdAchievementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
) {
  return ['games', '/games/{id}/achievements', toValue(params)] as const
}

export function getGamesIdAchievementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['achievements']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesIdAchievementsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .achievements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['achievements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesIdAchievementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGamesIdAchievementsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .achievements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesIdMoviesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
) {
  return ['games', '/games/{id}/movies', toValue(params)] as const
}

export function getGamesIdMoviesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['movies']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesIdMoviesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['movies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesIdMoviesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesIdMoviesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .movies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesIdRedditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
) {
  return ['games', '/games/{id}/reddit', toValue(params)] as const
}

export function getGamesIdRedditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['reddit']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesIdRedditQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .reddit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['reddit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesIdRedditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['reddit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesIdRedditQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .reddit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesIdSuggestedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
) {
  return ['games', '/games/{id}/suggested', toValue(params)] as const
}

export function getGamesIdSuggestedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['suggested']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesIdSuggestedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .suggested.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['suggested']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesIdSuggestedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['suggested']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesIdSuggestedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .suggested.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesIdTwitchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
) {
  return ['games', '/games/{id}/twitch', toValue(params)] as const
}

export function getGamesIdTwitchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['twitch']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesIdTwitchQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .twitch.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['twitch']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesIdTwitchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['twitch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesIdTwitchQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .twitch.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesIdYoutubeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
) {
  return ['games', '/games/{id}/youtube', toValue(params)] as const
}

export function getGamesIdYoutubeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: Parameters<ReturnType<typeof client.games>['youtube']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesIdYoutubeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .games(toValue(params))
        .youtube.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.games>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games>['youtube']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesIdYoutubeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games>['youtube']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesIdYoutubeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .games(toValue(params))
          .youtube.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenresQueryKey(options?: Parameters<typeof client.genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres', keyArgs] as const
}

export function getGenresQueryOptions(options?: Parameters<typeof client.genres.get>[0]) {
  return {
    queryKey: getGenresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenres<
  TData = Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
          ReturnType<typeof getGenresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genres.get({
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

export function getGenresIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.genres>[0]>) {
  return ['genres', '/genres/{id}', toValue(params)] as const
}

export function getGenresIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genres>[0]>,
  options?: Parameters<ReturnType<typeof client.genres>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenresIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .genres(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.genres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenresIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGenresIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .genres(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlatformsQueryKey(options?: Parameters<typeof client.platforms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platforms', '/platforms', keyArgs] as const
}

export function getPlatformsQueryOptions(options?: Parameters<typeof client.platforms.get>[0]) {
  return {
    queryKey: getPlatformsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platforms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatforms<
  TData = Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platforms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.platforms.get>>, { error: null }>['data'],
          ReturnType<typeof getPlatformsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platforms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platforms.get({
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

export function getPlatformsListsParentsQueryKey(
  options?: Parameters<typeof client.platforms.lists.parents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platforms', '/platforms/lists/parents', keyArgs] as const
}

export function getPlatformsListsParentsQueryOptions(
  options?: Parameters<typeof client.platforms.lists.parents.get>[0],
) {
  return {
    queryKey: getPlatformsListsParentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platforms.lists.parents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platforms.lists.parents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platforms.lists.parents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformsListsParentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platforms.lists.parents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformsListsParentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platforms.lists.parents.get({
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

export function getPlatformsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platforms>[0]>,
) {
  return ['platforms', '/platforms/{id}', toValue(params)] as const
}

export function getPlatformsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platforms>[0]>,
  options?: Parameters<ReturnType<typeof client.platforms>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .platforms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platforms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platforms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platforms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .platforms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPublishersQueryKey(options?: Parameters<typeof client.publishers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['publishers', '/publishers', keyArgs] as const
}

export function getPublishersQueryOptions(options?: Parameters<typeof client.publishers.get>[0]) {
  return {
    queryKey: getPublishersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.publishers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePublishers<
  TData = Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publishers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.publishers.get>>, { error: null }>['data'],
          ReturnType<typeof getPublishersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publishers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPublishersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.publishers.get({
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

export function getPublishersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.publishers>[0]>,
) {
  return ['publishers', '/publishers/{id}', toValue(params)] as const
}

export function getPublishersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.publishers>[0]>,
  options?: Parameters<ReturnType<typeof client.publishers>['get']>[0],
) {
  return {
    queryKey: computed(() => getPublishersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .publishers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePublishersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.publishers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publishers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPublishersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publishers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPublishersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .publishers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStoresQueryKey(options?: Parameters<typeof client.stores.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stores', '/stores', keyArgs] as const
}

export function getStoresQueryOptions(options?: Parameters<typeof client.stores.get>[0]) {
  return {
    queryKey: getStoresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStores<
  TData = Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
          ReturnType<typeof getStoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStoresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stores.get({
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

export function getStoresIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>) {
  return ['stores', '/stores/{id}', toValue(params)] as const
}

export function getStoresIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: Parameters<ReturnType<typeof client.stores>['get']>[0],
) {
  return {
    queryKey: computed(() => getStoresIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stores(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStoresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStoresIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStoresIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stores(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions(options?: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.get({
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

export function getTagsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return ['tags', '/tags/{id}', toValue(params)] as const
}

export function getTagsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
